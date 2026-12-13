# WebNetSide

[进入游戏大厅](https://siliconyc.github.io/WebNetSide/) · [直接开始五分钟路演](https://siliconyc.github.io/WebNetSide/games/g001-subnet-market/) · [历史实验室](https://siliconyc.github.io/WebNetSide/games/g001-subnet-market/#lab)

Clip Subnet Lab · 切片子网经营实验室。GitHub Pages 从 gh-pages 根目录发布，开发分支为 dev。使用方向键手动切换，数字 1–5 跳幕。投影前确认顶部证据标记旁的圆点已变为青色。

本仓库研究视频智能任务市场中任务发布者与矿工的持续博弈，以及弱观测、延迟反馈和代币排放下可证伪的机制优化。G001 现提供五幕路演与历史实验室。八周经营实验版仅在本地加载已核验的 M1 包。

## 仓库布局

| 目录 | 唯一职责 |
|---|---|
| [docs/](docs/README.md) | 研究、设计决议、工程规格、实验记录、路线图与各独立游戏需求包的权威入口 |
| [engineering/](engineering/README.md) | 将来的共享机制内核、视频执行器、数据契约、真实业务适配器及测试 |
| [simulation/](simulation/README.md) | 独立模拟游戏、多游戏 Pages 大厅及 ABS、红队实验预留目录 |

先读 [文档索引](docs/README.md)、[当前决议](docs/20-design/ADR-001-current-scope.md)、[M1 规格](docs/30-specifications/SPEC-001-mechanism.md) 和 [实验结论](docs/40-experiments/EXP-001-m1-review.md)。本文不替代各目录 README。

## 开发与文档治理

- 默认分支 **dev**。新增或更新文档的最终目标必须是 dev；不向 main 写入。协作开发建议从 dev 开短期分支、评审后合并回 dev；本次初始化按所有者指令直接提交 dev。避免强制推送和覆盖他人成果。
- 先修改适用的规格/决议，再实施与测试；若需要改变已经生效的规则，新增 ADR 说明替代关系，不能悄悄改写旧结论。
- 工程与仿真使用同一机制内核，不复制定价、验收、结算、排放规则。仿真中的隐藏真值不得流入机制接口。
- 仓库为公开仓库。不得提交密钥、授权令牌、未获许可的原视频、账号级隐私数据、内部聊天或未经同意的材料。外部资料用版本固定链接和必要摘要。
- 不将模拟结果描述为真实平台传播效果，不将计划描述为已经实现，不将实验通过描述为主网安全证明。
- GitHub Pages 承载多游戏门户。大厅位于 simulation/site，各游戏独立位于 simulation/games/<slug>，发布路径为 games/<slug>/。只发布经筛选的公开产物；构建和分支发布步骤见 [站点说明](simulation/site/README.md)。

## 模拟游戏

[游戏需求包索引](docs/60-games/README.md) · [多游戏架构决议](docs/20-design/ADR-002-multi-game-pages.md) · [G001 切片子网经营实验室](docs/60-games/g001-subnet-market/README.md) · [实现与操作](simulation/games/g001-subnet-market/README.md)。
