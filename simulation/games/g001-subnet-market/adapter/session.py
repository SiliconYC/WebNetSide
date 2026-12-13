"""Optional M1 bridge. Requires the verified M1 package, no substitute model."""
from dataclasses import replace, asdict
from heapq import heappop
import json
from contracts import Rule, BURN_UID
from mechanism import AdaptivePricePlugin, FixedPricePlugin, wilson_interval
from simulation import Scenario, World


class AwaitDecision(Exception):
    """The native review has computed stats but has not consumed the cohort."""


class Reviewed(AdaptivePricePlugin):
    name = "review"
    pending = None
    decision = None

    def propose_update(self, stats):
        candidate = AdaptivePricePlugin(self.rule).propose_update(stats)
        if candidate == self.rule:
            return self.rule
        if self.decision is None:
            self.pending = (stats, candidate)
            raise AwaitDecision()
        assert self.pending == (stats, candidate)
        if self.decision == "ACCEPT":
            self.rule = candidate
        self.pending = self.decision = None
        return self.rule


class Session:
    def __init__(self, config, seed, price, policy):
        if type(seed) is not int or not 0 <= seed <= 2147483647 or price not in (4.5, 6, 8):
            raise ValueError("Invalid seed or price")
        self.scenario = replace(Scenario(**config), initial_price=float(price))
        self.seed = seed
        self.policy = policy
        plugin = {"AUTO": AdaptivePricePlugin, "FIXED": FixedPricePlugin, "REVIEW": Reviewed}[policy]
        self.engine = plugin(Rule(price=float(price)))
        self.world = World(seed, self.engine, self.scenario)
        self.world._plan()
        self.pending = self.result = None
        self.log = []
        self.last_event = None

    def advance(self, unit):
        if self.pending or self.result or unit not in ("EVENT", "DAY", "WEEK", "END"):
            raise ValueError("Invalid advance")
        w = self.world
        stop = w.now + 24
        while w.queue:
            if unit == "DAY" and w.queue[0][0] > stop:
                w.now = stop
                break
            w.now, seq, kind, arg = heappop(w.queue)
            self.last_event = kind
            if kind == "REVIEW":
                try:
                    w._review(arg)
                except AwaitDecision:
                    stats, rule = self.engine.pending
                    self.pending = dict(id=f"{arg}/{seq}/{stats.rule_version}", week=arg,
                                        candidate=rule.price, stats=asdict(stats),
                                        interval=wilson_interval(stats.accepted_offers, stats.offers))
                    break
                if unit == "WEEK":
                    break
            elif kind == "ARRIVAL":
                w._arrival(*arg)
            elif kind == "DELIVERY":
                w._delivery(arg)
            elif kind == "OBSERVATION":
                w._observation(arg)
            elif kind == "EPOCH":
                w._epoch(*arg)
            else:
                raise ValueError(kind)
            if unit == "EVENT":
                break
        if not w.queue and not self.pending:
            baseline = FixedPricePlugin(Rule(price=self.scenario.initial_price))
            self.result = dict(played=w._results(), fixed=World(self.seed, baseline, self.scenario).run(),
                               config=asdict(self.scenario), decisions=self.log, policy=self.policy)
        return self.snapshot()

    def decide(self, proposal, decision):
        if not self.pending or proposal != self.pending["id"] or decision not in ("ACCEPT", "HOLD"):
            raise ValueError("Invalid or expired proposal")
        self.engine.decision = decision
        # No event was consumed between preview and approval. World verifies the
        # same batch, commits the selected rule and consumes the cohort once.
        self.world._review(self.pending["week"])
        self.log.append(dict(**self.pending, decision=decision, applied=self.engine.rule.price))
        self.pending = None
        return self.snapshot()

    def snapshot(self):
        w = self.world
        ledger = w.ledger
        pool = sum(a["pool"] for a in ledger.emission_entries)
        burned = ledger.chain.get(BURN_UID, 0)
        settled = list(ledger.settlements.values())
        return dict(hours=w.now, arrived=w.arrived_external, event=self.last_event,
                    price=self.engine.rule.price, version=self.engine.rule.version,
                    offers=sum(c["offer"] for c in w.offer_cases),
                    taken=len(w.jobs), reviewed=len(settled), missing=w.missing,
                    paid=sum(i.payment for i in settled), fees=sum(i.fee for i in settled),
                    refunded=sum(i.refund for i in settled), escrow=sum(ledger.escrows.values()),
                    burn=burned, pool=pool, earned=pool-burned,
                    history=w.price_history, pending=self.pending, result=self.result)


def handle(raw):
    global session
    arg = json.loads(raw)
    if arg["cmd"] == "create":
        session = Session(configs[arg["id"]], arg["seed"], arg["price"], arg["policy"])
        data = session.snapshot()
    elif arg["cmd"] == "decide":
        data = session.decide(arg["proposal"], arg["decision"])
    elif arg["cmd"] == "advance":
        data = session.advance(arg["unit"])
    else:
        raise ValueError("Invalid command")
    return json.dumps(data, allow_nan=False)
