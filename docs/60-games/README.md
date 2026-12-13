# 60 Games | 独立模拟游戏需求包

- 状态：ACTIVE（目录规则）
- 日期：2026-12-13
- 来源：[ADR-002 多游戏架构](../20-design/ADR-002-multi-game-pages.md)

这里不是整个站点的唯一游戏需求，而是所有独立游戏的产品文档集合。全局机制与统计边界仍以 ADR-001、SPEC-001–004、EXP-000/001 为准。新增游戏必须说明教学/科研目标、玩家身份、玩法与规则、UI、场景、数据与接口、验收及边界。

| ID | 游戏 | 源码入口（预留） | 状态 |
|---|---|---|---|
| G001 | [切片子网经营实验室 / Clip Subnet Lab](g001-subnet-market/README.md) | [g001-subnet-market](../../simulation/games/g001-subnet-market/README.md) | PROPOSED，默认路演优先，未实现 |

每个游戏目录独立编号 GNNN-NN，slug 采用 gNNN-topic，不随展示名称修改。加入第二个游戏只需增加独立需求包、源码目录及未来站点清单项；禁止将其他游戏逻辑塞入 G001。游戏内实验策略若与现行 SPEC 不同须显式标记沙盒，并另外审查，不能冒充标准机制。
