# ADR-002 多游戏产品与 Pages 架构

- 状态：ACTIVE（目录及发布边界）；各游戏功能仍为需求草案
- 日期：2026-12-13
- 来源：仓库所有者明确一个仓库未来承载多个独立模拟游戏
- 适用：文档、模拟程序、未来公开站点；补充 ADR-001，不替换其经济规则

## 问题与决策

原 simulation/site 同时承担站点入口和展示，若直接把第一个游戏的 HTML 当根页面，将使后续游戏依赖其布局、路由和数据。现决定保持三大一级目录不变，只在其内部引入游戏分区和门户边界。

| 路径 | 所有权 |
|---|---|
| docs/60-games/<slug>/ | 某一游戏的需求包、验收和独立版本 |
| engineering/core/ | 唯一机制实现：公开 DTO、定价、匹配、质量、信用、分账和 Burn |
| simulation/abs/ | 共享事件世界、策略、外生事件、评估真值 |
| simulation/experiments/ | 科研对照、场景批量运行、报告与可复现基线 |
| simulation/games/<slug>/ | 某一游戏的会话控制、专属交互/UI、素材与测试 |
| simulation/site/ | 游戏大厅、目录清单与静态发布组装，不拥有任何游戏的经济状态 |
| simulation/results/ | 本地运行输出及经审查可发布快照 |

依赖方向：games → abs/core；experiments → abs/core；abs → core；site 只负责组装各游戏的公开产物。core 不依赖仿真或游戏，游戏之间不相互 import，不复制机制。可共用的 UI 小组件仅在第二个真实需求出现时再抽取，不先造框架。

## 多游戏路由

未来站点根路径为大厅，列出已发布游戏；G001 路径为 games/g001-subnet-market/，后续游戏为其他稳定 slug。每个游戏有独立入口、版本、运行状态及回大厅入口；根目录不自动跳转 G001。对仓库型 Pages 前缀（例如 /WebNetSide/）使用相对资源与显式 base path，深层链接可直接刷新。游戏未就绪不伪装已上线。

## 替代与兼容

替代初始 simulation/site 的“单一展示入口”含义，扩展 GOV-001 的游戏包编号规则，更新根 README、docs README、simulation README、PLAN-002 与历史记录。旧 M1 研究、规格、实验文件和结果不迁移、不改写。当前只创建 Markdown 和导航。未来启用 Pages、发布 workflow、浏览器 Python 运行时版本与性能尚待实施验证。

[游戏目录规则](../60-games/README.md) · [发布规划](../50-roadmap/PLAN-002-pages.md) · [G001 需求包](../60-games/g001-subnet-market/README.md)
