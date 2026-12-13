# GOV-002 术语、证据与来源

- 状态：ACTIVE
- 日期：2026-12-13
- 来源：历轮评审、M1 README、上游固定版本

## 核心术语

| 术语 | 含义 |
|---|---|
| Publisher | 任务发布者，提供真实需求、授权素材、预算和预先约定验收 |
| Miner | 完成视频智能任务的矿工；非必然等同于独立分发者 |
| Validator | 独立核验与协议权重提交角色；不是本项目两类主要商业参与者之一 |
| Mechanism | 定价、匹配、验收、结算与有限规则调整内核 |
| ABS | Agent-Based Simulation，允许隐藏真值存在，但不泄露给机制 |
| V / C / W | 潜在商业价值 / 实际资源成本 / 经济剩余；W 不是排放或成交额 |
| Q / A | 传播代理评分 / 独立交付验收；不可混为一谈 |
| B / F / E | 商业本金挂牌价 / 不可返还独立费用 / 可控矿工排放池 |
| Burn UID | 仿真中假设确实销毁的权重接收者，非普通地址；真实链须另证 |
| L1/L2/L3/L4 | 合法真实平台观测/可信历史对照/独立人工或模型盲测/合成 |
| MVM / M1 | 最小可行机制 / 首个可运行参考里程碑 |

## 来源登记

- 上游切片专案：polluxchou/web-net，固定 commit [5d3c2b7ff2f9969f0a0ad4a618758c743c788070](https://github.com/polluxchou/web-net/tree/5d3c2b7ff2f9969f0a0ad4a618758c743c788070)。4 份报告 + 20 份研究笔记，另有 README、index.html、.gitignore。上游报告引用的第三方事实未在本次文档整理中逐条重验。
- 本项目：SiliconYC/WebNetSide，默认 dev。M1 参考代码包由前序讨论生成并运行，现仅导入其文档和结果，不导入代码。
- 历轮评审：2026-12-13，同一 Hackathon 讨论，按 [历史演进](../90-history/HIST-001-discussion-evolution.md) 固化结论，不复制私人聊天全文。
- Bittensor [hyperparameters](https://guides.learnbittensor.org/subnets/subnet-hyperparameters)、[Subtensor storage](https://guides.learnbittensor.org/subtensor-api/storage) 为真实链能力核查入口，不代表已完成当前链验证。
- 平台接口：[TikTok video query](https://developers.tiktok.com/doc/tiktok-api-v2-video-query/)、[YouTube Analytics metrics](https://developers.google.com/youtube/analytics/metrics)、[YouTube API policies](https://developers.google.com/youtube/terms/developer-policies)。具体 API 权限、指标和许可必须按接入时重新核验。
