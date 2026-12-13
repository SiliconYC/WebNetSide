# SPEC-003 商业托管、排放分账与 Burn UID

- 状态：ACTIVE（M1 仿真假设，主网接入 BLOCKED）
- 日期：2026-12-13
- 来源：经济红队、最后三项修正、M1 emission.py / README
- 适用：可控矿工排放池，不包括 owner/validator 份额

## 两类账本

商业账本记录发布者外部资金、B、独立不可返费用 F、实际支付、退款、费用凭证、结算 ID。支付+费用+退款=原始托管额 B+F，且支付<=B；质量通过支付 B，未通过/未知超时退 B。F 必须预先约定、实际支付到联盟之外的不可返审核方；即使未通过或缺失也已产生审核成本。不得将退款本金当攻击损失，不得将内部循环转账记为外部商业收入。

排放账本独立记录 epoch、完整池 E、经核验 claim、实际分配、Burn 金额、权重、费用凭证消费状态。生产要记币种、实际可变现价格和估值日期；M1 所有金额为固定购买力合成计价单位，未模拟代币波动。

矿工 U_m=P+E_m-C_m-L_m；发布者 U_p=V-D-L_p。若联盟双方洗单，P 内部抵消，净收益为 E_coalition-F-C_attack-L。只有在 E 确实受限、费用不可返、无未计入其他外部收益时才能证明相应界限。

## 归一化排放

每条唯一费用收据 i 绑定真实已付款任务、原合同矿工；s_i=t_i×r_i∈[0,1]，质量档 t 与履约 r 见 SPEC-001/002；未验收 s=0。0<lambda<1；M1 lambda=0.5。

- c_i=lambda F_i s_i；C=sum(c_i)。
- 若 C>0 且 E>0，a=min(1,E/C)，e_i=a c_i；否则 e_i=0。
- E>0：w_m=sum(e_i 属于矿工 m)/E，w_BURN=1-sum(w_m)。
- E=0：所有金额为零，w_BURN=1，其他权重为零。
- 任何 UID 不得以 BURN_UID 名义领普通矿工奖励。禁止再次仅对真实矿工归一化。

所有金额及权重非负有限，sum(w including Burn)=1；sum(amount including Burn)=E；每笔 e_i<=lambda F_i；凭证仅使用一次，不能跨 epoch 复用、盗领、退款冒领，且支付记录与矿工匹配。无合格任务全部 Burn。质量和信用只能在封顶内改变权重，不增加总上限。费用接收者不得返还攻击联盟。

例：本金 100、F=10、E=2000（20×本金），矿工最多 5，Burn 至少 1995，即 99.75%。洗单联盟在仅考虑可控排放且无其他外部收益时净额 <= -(1-lambda)F-C_attack-L；即使场内全是洗单矿工，也不能因重新归一化放大为 100%。

注意：实验的 20× 使用双方一致的外生需求参考收入（默认 B=6 加 F=.6）定义，并另报实际成交收入的倍数；与上述本金算例的分母不同。不得混用。

## 真实链能力闸门

Burn UID 是 M1 假设的协议能力，不是给普通地址取名就自动销毁；真实 Yuma 权重裁剪、聚合、量化、owner/validator 奖励、Recycle 与 Burn、代币流动性均未实现。需在对应链和配置上核验可达权重与实际分配、有效 Burn 行为、异常/零合格场景和多角色联盟。参考 [Bittensor hyperparameters](https://guides.learnbittensor.org/subnets/subnet-hyperparameters) 与 [storage](https://guides.learnbittensor.org/subtensor-api/storage)。若无法确保链上实际受控排放封顶，或费用可返/联盟可取得模型外排放，不宣称该净收益界限成立，不进入主网真实资金运行。
