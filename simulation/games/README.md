# Games | 独立模拟游戏

每个游戏在自己的 slug 子目录中开发，独立入口、素材、版本与测试。唯一经济规则仍在 engineering/core；共享仿真在 simulation/abs。游戏之间不互相 import。游戏局部文档只在 docs/60-games 存放，源码目录 README 只导航。

| ID | 源码入口 | 需求包 |
|---|---|---|
| G001 | [g001-subnet-market](g001-subnet-market/README.md) | [切片子网经营实验室](../../docs/60-games/g001-subnet-market/README.md) |

后续游戏可不同技术表现，但必须复用适用机制或清楚标记不适用；独立构建输出交给 simulation/site 汇总为 games/<slug>/。G001 已实现路演与历史实验室。
