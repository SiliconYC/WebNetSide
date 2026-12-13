# Simulation | 模拟程序与游戏

**状态：G001 静态路演、历史实验室和多游戏大厅已实现。原内核独立提供。**

目标是使用 engineering 中唯一机制内核，运行共享 ABS、可复现实验及多个独立模拟游戏。仿真知道潜在能力、成本、价值、攻击联盟，机制和玩家决策界面不得在标准决策时读取隐藏真值。

## 计划结构（按需建立）

| 路径 | 职责 |
|---|---|
| abs/ | 共享事件驱动 World、六种智能体、外生任务/排放场景 |
| experiments/ | 配对种子、压力矩阵、指标与科研运行入口 |
| fixtures/ | 获许可的公开输入或清楚标记的合成/回放证据 |
| [games/](games/README.md) | 各个独立模拟游戏的入口、UI、会话及游戏适配 |
| [site/](site/README.md) | Pages 游戏大厅与静态产物组装，不含具体游戏算法 |
| results/ | 本地生成的报告与 JSONL；精选脱敏公开快照 |

游戏源码不放 site；独立游戏不得互相依赖。第一款游戏需求见 [G001](../docs/60-games/g001-subnet-market/README.md)。游戏可使用浏览器 Python worker 执行共享内核，或读取由其生成的确定性回放；不得用 JS 独立发明定价、奖励或随机结果。首款 G001 默认先展示五分钟路演（[叙事及数字规范](../docs/60-games/g001-subnet-market/G001-09-pitch.md)）；该静态报告展示无需加载 Python，完整可玩经营才启用 Worker。只读回放及报告展示均不是可操作的实时游戏。所有展示区分 SYNTHETIC、L2/L3 回放与 L1 观测。

## 实验及 Pages

科研固定/自适应对照遵守 [EXP-000](../docs/40-experiments/EXP-000-protocol.md)，玩家干预的游戏记录单列。完整结果见 [EXP-001](../docs/40-experiments/EXP-001-m1-review.md)。多游戏发布规则见 [ADR-002](../docs/20-design/ADR-002-multi-game-pages.md) 及 [PLAN-002](../docs/50-roadmap/PLAN-002-pages.md)。构建、部署和离线彩排见 [站点说明](site/README.md)。
