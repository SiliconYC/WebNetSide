# 文档中心与维护规则

本目录是 WebNetSide 的决议与规格中心。使用中文正文、ASCII 路径、稳定文档编号、相对链接。外部来源尽量固定 commit。默认分支为 dev，所有文档最终写入 dev。

## 分区（按用途，而不是按作者或聊天日期）

| 分区 | 内容 | 入口 |
|---|---|---|
| 00-governance | 文档规则、状态语义、术语与来源 | [README](00-governance/README.md) |
| 10-research | 上游研究摘要、市场/技术证据、现状审计 | [README](10-research/README.md) |
| 20-design | 当前设计决议、取舍、经济红队与威胁模型 | [README](20-design/README.md) |
| 30-specifications | 可编码规则、公式、接口、状态机、不变量 | [README](30-specifications/README.md) |
| 40-experiments | 实验协议、原始报告、实测结论与反例 | [README](40-experiments/README.md) |
| 50-roadmap | Milestone、执行顺序、验收与发布规划 | [README](50-roadmap/README.md) |
| 60-games | 独立游戏需求包、玩法、界面、接口和验收 | [README](60-games/README.md) |
| 90-history | 历轮讨论的演进记录、已淘汰方案与替代关系 | [README](90-history/README.md) |

## 阅读顺序

1. [ADR-001 当前有效范围](20-design/ADR-001-current-scope.md)。
2. [研究综述](10-research/RES-001-upstream-research.md) 与 [现有模拟器审计](10-research/RES-002-upstream-simulator.md)。
3. [核心机制](30-specifications/SPEC-001-mechanism.md)、[证据与质量](30-specifications/SPEC-002-evidence-quality.md)、[排放与账本](30-specifications/SPEC-003-emission-ledger.md)、[接口契约](30-specifications/SPEC-004-interfaces.md)。
4. [经济红队](20-design/DES-001-threat-model.md)、[样本复杂度](20-design/DES-002-sample-complexity.md)。
5. [实验协议](40-experiments/EXP-000-protocol.md)、[M1 结果解释](40-experiments/EXP-001-m1-review.md)、[原始完整报告](40-experiments/EXP-001-artifact-experiment-report.md)。
6. [后续工作](50-roadmap/PLAN-001-milestones.md) 与 [Pages 规划](50-roadmap/PLAN-002-pages.md)。
7. [多游戏架构决议](20-design/ADR-002-multi-game-pages.md) 与 [模拟游戏需求包](60-games/README.md)；首款 G001 优先阅读 [五分钟路演要求](60-games/g001-subnet-market/G001-09-pitch.md)。
8. [历轮讨论与失效设计](90-history/HIST-001-discussion-evolution.md)。

## 维护协议

- 每个新文档开头声明 ID、状态、日期、来源、适用范围；可变规则的变更增加替代 ADR，更新索引与交叉引用。状态见 [治理规则](00-governance/GOV-001-document-policy.md)。
- 设计决议回答“做什么/不做什么”，SPEC 回答“怎么实现/如何验证”，实验记录回答“实际发生什么”，路线图回答“下一步做什么”。同一公式或阈值只设一个权威位置，其他文档引用，不复制多套规范。
- 保留已否证或弃用的历史论证，不把它们放进当前有效规格。实验报告保留原始版本，不为美化结论重写。
- 新游戏使用 GNNN 稳定编号和独立子目录；局部需求使用 GNNN-NN 编号。游戏需求只规定产品交互、演示数据和适配，不替代全局 ADR/SPEC。若需改变核心机制，先提出独立 ADR 与对照验证。
- 外部报告的数字若未逐条核验，标注为上游所述；实验数据注明合成还是实测。真实业务数据、代码、站点与文档不混存。
