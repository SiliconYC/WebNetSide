# G001-05 工程架构与共享引擎接口

- 状态：PROPOSED
- 日期：2026-12-13
- 来源：ADR-001/002、SPEC-001–004、EXP-000、G001-02
- 适用：G001 可玩版、浏览器运行时与科研基线隔离

## 0. 两道交付闸门：先路演，后完整可玩

P0a 的默认五幕路演是静态、可离线展示的产品层，依赖已归档的 EXP-001 报告、G001-09 经过审计的数字及其版本化摘要，不依赖 Python/WASM、M1 源码迁入、实时任务或第三方服务。浏览器读取同一份经过校验的公开数据清单，渲染图表、逐幕揭示、来源抽屉及明确标记的原理算例。原理算例仅显示固定条件下的算术（100/10/2000），不是重写交易内核；不得把教学动画包装成实时市场。加载失败时应从本地静态资源展示事实或报错，不生成随机替代数值。

P0b 才执行 World 和真实机制决策，保留以下全部引擎约束。路演不应预加载 Python；只有用户选择亲手经营/实际运行实验才加载运行时。已有的历史结果和后来现场单 seed 结果分开；任何现场运行都不能覆盖台上的 100 配对种子均值。完整前端可同时有两入口，但必须分别标识完成状态。

## 1. 架构决议

GitHub Pages 只托管静态文件，不能在服务器执行 Python。可玩版推荐 Pyodide（浏览器 Python/WASM）+ module Web Worker + 原生 HTML/CSS/JS 或轻量前端实现。浏览器运行 Python 引擎，JS 只发命令、显示事件、渲染图表与动画，不另写定价、随机世界、验收、信用、结算或 Burn 算法。Python 3.11 标准库参考包仍是本地科研基线；浏览器 runtime 的实际 Python 版本、平台兼容、文件访问与浮点一致性必须在技术探针后固定，不能假设与本地天然一致。

    Portal (simulation/site)
         └─ Game G001 (simulation/games/g001-subnet-market/ui)
               ⇄ JSON messages ⇄ Worker / SessionAdapter
                                  └─ simulation/abs World
                                       └─ engineering/core
    simulation/experiments ──────────┘

本地 CLI 和浏览器共用 World、随机寻址、场景配置、机制及 Ledger。只在游戏 adapter 中处理时间步进、人类审阅和可见状态。页面不可通过外部 API Key 获取视频模型；真实模型输出由 M2 在本地执行并导出获许可的证据。

参考：[Pyodide Web Worker](https://pyodide.org/en/stable/usage/webworker.html)、[GitHub Pages 创建说明](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)。优先将经版本锁定的必需运行资源和公开 Python 模块打包进静态产物；如使用 CDN，固定精确版本/来源，处理网络失败并记录依赖，不使用 latest。发布时只复制允许公开的必要模块和资源，不暴露私有数据。浏览器 Worker 不是安全沙箱证明，访问源码/DevTools 的玩家可看到合成世界内部状态；本游戏无真钱和多人排名，不承诺抵御本地作弊。

## 2. M1 迁入与事件步进（首要技术闸门）

当前仓库只有文档。先取得并迁入原 M1 五模块、保存源哈希，运行原检查与基线报告。不要将旧 index.html 作为引擎。审查 World 的实际事件队列、慢循环更新与随机生成位置；以最小重构增加 step/advance、事件订阅、可见快照、终局统计接口。若原实现使用一次性 run，拆成可中断迭代流程；不得用前端回推结算或按任务重新随机抽样。重构前后同配置、seed、自动/固定模式应有一致的经济结果和逻辑事件顺序。

人工模式只加规则批准门。M1 AdaptivePricePlugin.propose_update 可能修改自身 rule，必须先在隔离的候选状态计算提议，避免预览即生效。推荐从旧 Rule 和成熟 BatchStats 调用同一提议逻辑，生成候选；可通过抽取无副作用的共享方法或有测试的克隆适配实现，不复制 Wilson 公式。保存待审议对象与原版 guard 结果，暂停队列于实际 review event。采纳：校验 proposal_id、batch_id、旧 version、合法 B 边界，只将候选应用到之后任务；暂缓：保留旧 Rule；两者都标记批次已消费。期间不签新合同。原本无提议时继续运行。自动全部采纳、人工全部采纳及标准自适应应等价；人工全部暂缓与固定价应等价。若无法建立等价性，阻断可玩版，不伪造前端分支。

原 M1 机制的成熟窗口、任务数量、版本、排放 epoch、事件优先级和延迟可用时间均保持；同时间戳事件稳定排序，使用引擎已有或明确记录的 tie-breaker。游戏的日/周推进只是按世界时间消费完整事件。清算尾段遵循原引擎规则，记录实际截止时刻和未结项，不擅自给未成熟任务补付款。对照固定价在相同场景、seed、起始 B 下独立运行，可在本局结束后顺序计算；不让玩家在途中读取对照的未来结果。

## 3. 会话与消息契约（v1）

以下是数据接口规范，不是实际代码。数值非有限、非法枚举、超界输入拒绝；所有 ID 为稳定字符串。每个会话单调递增 event_seq，命令按 client_seq 幂等，run_id 隔离不同开局；任一时刻只允许一条改变世界的命令处于执行中。

### Request

| 字段 | 类型/约束 |
|---|---|
| schema_version | 固定 1 |
| request_id | 唯一字符串；相同 ID + payload 重发只返回之前确认，不重复执行 |
| run_id | CREATE 前 null，之后匹配当前会话 |
| client_seq | 单调递增整数 |
| type | CREATE / ADVANCE / DECIDE / SNAPSHOT / INSPECT / FINALIZE / ABORT |
| payload | 对应类型的白名单字段，不接受任意 Python/JS 表达式 |

| 类型 | payload 与行为 |
|---|---|
| CREATE | scenario_id, seed, initial_price, policy (FIXED/AUTO/REVIEW), evidence_bundle_id 或 null；校验场景/seed/价格范围后建立隔离 World |
| ADVANCE | until: NEXT_EVENT / NEXT_DAY / NEXT_REVIEW / END；可附 max_events 的有界批量请求；不跨过人工待决策点；自动播放由 UI 连续发此命令 |
| DECIDE | proposal_id, expected_rule_version, decision: ACCEPT/HOLD；仅 AWAIT_DECISION 合法，同批次一次 |
| SNAPSHOT | 无参数；返回当前公开状态，不推进 |
| INSPECT | kind: TASK/MINER/LEDGER/REVIEW；对应当前已知 ID；无隐藏真值或未来事件 |
| FINALIZE | 到达 horizon 后执行引擎允许的尾段；若已完成则幂等返回结果；随后可生成同 seed 固定价对照及终局审计 |
| ABORT | 停止会话，保留最后确认状态/错误原因；不得发完成局成绩 |

暂停为 UI 停止发送 ADVANCE，不是中断已提交的交易；当前短批次完成后暂停。取消长任务可终止 Worker，但该会话为 ABORTED/ERROR，不冒充已结算。切换场景或重开使用新 run_id，旧消息不影响新局。

### Response / EventBatch

| 字段 | 类型/含义 |
|---|---|
| schema_version, request_id, run_id, client_seq | 对应请求 |
| status | READY/RUNNING/PAUSED/AWAIT_DECISION/DRAINING/COMPLETED/ABORTED/ERROR |
| from_event_seq / to_event_seq | 本次连续事件范围；空批次单列 |
| sim_time / arrivals / week / horizon | 世界时间、外部需求计数、周序号与目标上限 |
| events | 已发生事件的投影，按 event_seq 排序 |
| snapshot | 最新公开视图（见 G001-06）；UI 丢帧后可全量刷新 |
| pending_proposal | null 或绑定 batch、旧 version、候选 B、Wilson、守门与原因的公开提议 |
| result | null 或终局结果/对照/manifest；仅 terminal 时含允许公开的模拟真值 |
| error | null 或 code/message/recoverable；失败不能提交部分虚构结果 |

事件投影至少 event_id、event_seq、sim_time、kind、task_id(可空)、actor_public_id(可空)、rule_version、reason_code、已核验金额字段或 null、evidence_level。逻辑类型：TASK_ARRIVED、PUBLISHER_REJECTED、NO_ELIGIBLE_MINER、MINER_OFFER/REJECTED/ACCEPTED、ESCROW_FUNDED、SUBMITTED、OBS_PENDING/READY/MISSING、ASSESSMENT、PAYMENT/REFUND、CREDIT_UPDATED、EMISSION_EPOCH、REVIEW、RULE_PROPOSED/APPLIED/HELD、HORIZON_REACHED、COMPLETED、ERROR。适配器负责从真实 World 事件/账本投影，若原事件命名不同建立映射表；不能凭 UI 计数猜造事件。必要时引用 event_id/settlement_id/claim_id 防止重复聚合。

### PublicSnapshot

- rule: version、B、fee_rate、显示阈值、policy
- market: 外部需求、发布者/矿工报价分母和接受数、拒单/无人合格、等待、交付、通过/失败/未知等聚合
- actors: 当前可公开的发布者/矿工 ID、余额/预算的模拟公开值（若引擎没有公开则 null）、模型版本、资格、公开质量/信用、忙闲
- ledgers: 已确认商业托管/付款/费/退款；当前/累计排放池、领取、Burn，未完成金额单列
- reviews: 成熟批次、区间及守门，只有当期已可用数据
- provenance: evidence class、source/core/scenario/runtime versions、seed、已消费记录计数

禁止把内部 World、真实 cost、latent V/quality、coalitionId、攻击身份、未来样本、未可用盲测结果序列化到运行视图或插件。终局评估器可以读取真值，产出明确标识的 audit_result。教程只读“上帝视角”单列，不能在进行中的人工局使用。I1–I5 和额外 Ledger 约束继续由 Python 执行，UI 错误不能跳过。

## 4. 性能、兼容与降级

先验证浏览器 runtime 可以加载核心、无网络执行 M1 事件、支持固定种子与 JSONL/内存输出（浏览器不依赖本地文件路径或 multiprocessing）。本地科研 runner 不被打包为浏览器运行任务；只共享它的可用场景/指标定义。将一次推进切为有界事件批次，避免主线程阻塞，UI 在每批之间更新。默认桌面近期 Chrome/Edge、Firefox、Safari 及近期 iOS Safari 进行实测；具体最低版本以选定 runtime 官方支持和实测为准，不提前承诺。

预算目标：大厅和 G001 默认路演均不加载 Python runtime；用户主动进入 P0b 实时经营或实验后按需加载，加载进度可见、失败有超时与重试。加载后按钮点击到反馈目标 200ms 内（可先显示处理中）；标准 800 外部到达单局在目标桌面浏览器执行目标 10 秒内（不含人工等待/动画/runtime 首载），移动端目标 30 秒内；这些为测试目标，未验证。若未达成优先减少渲染频率/改分批，不减少科研 horizon 或更改模型。必要时明确延长预算并记录。大 trace 在内存按需索引、分页，避免一次渲染所有任务。

若 runtime/Worker 不可用或对照校验失败，P0a 五幕路演仍应正常运行；有可验证回放时另提供标记“只读历史回放”的入口，播放/暂停/查账可用，人工经营按钮禁用并说明原因；不以随机数 JS 或拼接未验证的分支回放冒充实时游戏。不支持 P0 的跨刷新恢复；可下载本局摘要和决策日志，重跑采用相同版本和 seed。

## 5. 记录与重复性

终局 manifest 至少 game_version、core_commit/hash、ABS/scenario/contract schema versions、runtime/python version、seed、initial_config、policy、decision_log（proposal_id/batch_id/decision/actual_version/time）、horizon、evidence_bundle_hash、event_trace_hash、result_hash、错误/退出状态。可重复性比较应规范化浮点与 JSON 键顺序、忽略墙钟和 UI 动画；精确字段要求一致，数值容差在验收中定义。新适配器不能自行选择 seed 或删掉失败。经营局导出与科研结果分目录及类型，见 G001-06/08。