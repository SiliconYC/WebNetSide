# SPEC-004 共享内核接口、状态与不变量

- 状态：ACTIVE（M1 参考基线）
- 日期：2026-12-13
- 来源：M1 contracts.py、mechanism.py、simulation.py、README；前序接口规格
- 适用：工程与仿真共同契约

以下为接口字段及签名说明，不是可执行程序。M1 参考实现使用冻结 dataclass/enum，精简字段如下；未来真实适配器可补充活动 ID、平台、指标版本、许可和真实账本精度，不得绕过冻结合同。

| DTO | M1 主要字段 |
|---|---|
| Rule | version, price, fee_rate, lambda_fee, quality_threshold, high_quality, min_quality_trials, min_price, max_price |
| Task | task_id, publisher_id, source_hash, category, budget, created_at |
| MinerPublicState | miner_id, model_id, quality_wins, quality_trials, successes, failures, busy |
| Quote | task_id, rule_version, base, fee；total=base+fee |
| Contract | task_id, publisher_id, miner_id, model_id, source_hash, rule, base, fee, issued_at；escrow=base+fee |
| Submission | task_id, miner_id, model_id, artifact_hash, technical_ok, public_score, claimed_baseline, delivered_at |
| Observation | task_id, level, status, blind_wins, blind_trials, suite_id, observed_at, available_at |
| Assessment | task_id, accepted (True/False/None), quality_score (数值或 None), tier, reason |
| Settlement | task_id, publisher_id, miner_id, rule_version, settlement_id, payment, fee, refund, status |
| EmissionClaim | claim_id, miner_id, fee_paid, score, verified |
| EmissionAllocation | epoch_id, pool, weights, amounts, claim_amounts, burned |
| BatchStats | rule_version, offers, accepted_offers, publisher_offers, publisher_accepts, quality_observed, quality_passed, security_ok, cost_ok |

EvidenceLevel: LIVE=L1, HISTORICAL=L2, PROXY=L3, SYNTHETIC；ObservationStatus: READY/MISSING；SettlementStatus: PAID/REFUNDED。available_at>=observed_at；缺失记录 wins/trials=0 且不可解释为质量零分。真实 L1 传播指标扩展只进入观测统计，当前付款门槛不使用它。

## 插件方法（M1 已有接口签名）

| 方法 | 输入 → 输出 |
|---|---|
| quote | Task → Quote |
| match | Task, tuple[MinerPublicState] → miner_id 或 None |
| score | Contract, Submission, Observation → Assessment |
| settle | Contract, Assessment → Settlement |
| update_state | MinerPublicState, Assessment, Observation → 新 MinerPublicState |
| emission_claim | Contract, Assessment, MinerPublicState → EmissionClaim |
| propose_update | BatchStats → Rule（固定插件原样返回） |

实际资金与排放由独立 Ledger/分配器校验执行，不允许插件直接划账。M1 使用独立 emission.py 分配器而非早期伪接口的 emission_weights 方法。

## 事件与隐藏状态

逻辑生命周期：创建报价 → 真实/模拟资金托管 → 分配与签约 → 交付 → 等待独立质量证据 → 验收通过/失败/未知超时 → 结算 → 排放周期处理 → 成熟批次评审。延迟事件只能在 available_at 后消费，关闭窗口后不得重复扣款；信用和规则只使用成熟证据。早期 CREATED/FUNDED/ASSIGNED/DELIVERED/ACCEPTED/OBSERVATION_PENDING/OBSERVED/UNOBSERVABLE/CLOSED 是概念状态描述，不宣称 M1 已有同名完整枚举。

World 独占私有状态：矿工真实实体/联盟、skill、unit cost、capacity、余额、strategy；发布者真实预算、隐藏任务价值、最低质量偏好、联盟。支持 HONEST、WASH_TRADE、SYBIL、BASELINE_POISON、HIDE_SKILL、LOW_EFFORT_GAMING。动作见 DES-001，实际运行策略见 EXP-000。禁止 World 或隐藏攻击标签、成本、真实价值进入机制。DTO 精确类型白名单防止程序意外泄漏，不是恶意 Python 插件安全沙箱。

## 五组强制断言与额外账本边界

| ID / 函数 | 约束 |
|---|---|
| I1 invariant_public_boundary | 仅白名单公开 DTO/标量；拒绝私有对象、未约束映射、非有限数 |
| I2 invariant_escrow | 金额非负有限，付款+费+退款等于合同托管且不超过余额，付款<=B，费用不变 |
| I3 invariant_once | task_id 和结算幂等 ID 均唯一 |
| I4 invariant_frozen | 锁定报价与费率、任务/矿工/模型版本，结算绑定双方及规则版本 |
| I5 invariant_emission | 含 Burn 权重归一、金额守恒、费用凭证单次封顶、无未核验支付 |

额外 Ledger 断言拒绝跨周期复用、退款任务领取、凭证盗用和返费。证据来源和许可也由适配器验证；真实业务禁止用 SYNTHETIC 做真实验收/支付或 L2/L3 冒充 L1。所有断言须真正执行；参考包拒绝 Python -O。真实系统未来需采用明确异常和持久幂等保障，而非仅依赖 Python assert。
