"""Run with PYTHONPATH including the five original M1 modules."""
from dataclasses import asdict
from pathlib import Path
import sys

from run_experiment import scenarios, audit_self_tests
from mechanism import AdaptivePricePlugin, FixedPricePlugin
from simulation import World

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "adapter"))
from session import Session


def play(config, seed, decision, unit="END"):
    game = Session(asdict(config), seed, 6, "REVIEW")
    while not game.result:
        if not game.pending:
            game.advance(unit)
            continue
        proposal = game.pending["id"]
        game.decide(proposal, decision)
        try:
            game.decide(proposal, decision)
        except ValueError:
            pass
        else:
            raise AssertionError("duplicate decision")
    return game.result


if __name__ == "__main__":
    assert sum(audit_self_tests().values()) == 27
    for config in scenarios(800):
        for seed in range(3):
            for choice, plugin in (("ACCEPT", AdaptivePricePlugin), ("HOLD", FixedPricePlugin)):
                found = play(config, seed, choice)
                expected = World(seed, plugin(), config).run()
                for field, value in expected.items():
                    if field != "plugin":
                        assert value == found["played"][field], (field, config.name, seed)
                if choice == "HOLD":
                    assert found["fixed"] == expected
                if config.name == "main" and seed == 0:
                    assert found["decisions"]
                    for unit in ("DAY", "WEEK", "EVENT"):
                        assert play(config, seed, choice, unit) == found
        print("PASS", config.name, flush=True)
