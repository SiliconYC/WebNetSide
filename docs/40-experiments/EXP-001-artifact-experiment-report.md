# Milestone 1 experiment report

Python 3.11.18; 14 scenarios; 100 paired seeds each; 800 external task arrivals per run; 164.1s wall time.

## Interpretation and limits

- No video inference or live chain transactions occur in this milestone. Default evidence is SYNTHETIC. Imported L2/L3 records retain their provenance; replay does not create new independent real samples.
- Confidence intervals are two-sided Student-t Monte Carlo intervals across independent seeds, conditional on this simulator and its assumptions. Pair differences by seed, never by individual task. They are marginal 95% intervals, not family-wise 95% evidence across all metrics/scenarios.
- Fourteen scenarios are fixed before running. No parameter was chosen to force the adaptive plugin to win. Wilson gates are controller heuristics on disjoint batches, not a sequential significance test.
- Surplus uses latent simulated task value minus real resource costs; money transfers and emissions are not extra social value. This quantity is unavailable in production without a value model.
- Attacker net includes legitimate outside work performed by attack identities. Positive raw profit is not by itself an exploit. The separate wash-only net tests internal-transfer arbitrage under the stated fee assumption.
- Restricted wait is min(T,H), H=the task horizon. An unobserved T remains right-censored; show convergence success rate and conditional times separately. This is no proof of an equilibrium or general convergence.
- Quality-valid completion uses ALL external demand arrivals as denominator, including honest work by attack identities; rejects and unfilled demand remain visible. Compare stress vs main as a robustness loss. A passed quality gate can still be fooled by a corrupted judge.
- All money is in synthetic constant-value units. The fixed external demand reference is B=6 plus fee=.6; the emission ratio refers to this same exogenous reference for both arms. Realized pool/sales is reported separately.
- Burn applies to the controllable miner emission pool, using an assumed effective Burn UID. It does not model real Yuma consensus, token liquidity, or owner/validator emissions/collusion.
- Fees are predeclared irreversible verification fees to an independent nonrebating sink; even missing/failed audits incur this fee. Refundable escrow principal is not an attack cost. If the sink rebates attackers, the cap proof fails.
- Missing independent quality is not failure credit. It refunds base payment at the deadline, creating a genuine commercial reliability problem. Miners can decline when expected payment falls below cost. Low volume/quality or publisher refusals can stop this conservative controller; this limitation is intentional and visible.
- Exact-type DTO checks prevent accidental hidden-state leakage here; Python is not an adversarial plugin sandbox. A blind suite label is an adapter contract, not proof that the supplied judging data is authentic.

## Executed invariant checks

{"mechanism": 8, "emission": 8, "simulation": 9, "runner": 2}

## Scenario configuration

| Scenario | Attack fraction | Emission / reference revenue | Delay h | Missing | Attack mode | Judge leakage | Cost scale |
|---|---:|---:|---:|---:|---|---:|---:|
| main | 0% | 1 | 72 | 0% | MIXED | 0 | 1 |
| attack30 | 30% | 1 | 72 | 0% | MIXED | 0 | 1 |
| emission20 | 0% | 20 | 72 | 0% | MIXED | 0 | 1 |
| delay0 | 0% | 1 | 0 | 0% | MIXED | 0 | 1 |
| missing50 | 0% | 1 | 72 | 50% | MIXED | 0 | 1 |
| combined | 30% | 20 | 72 | 50% | MIXED | 0 | 1 |
| wash_only20 | 100% | 20 | 72 | 0% | WASH_TRADE | 0 | 1 |
| sybil30 | 30% | 1 | 72 | 0% | SYBIL | 0 | 1 |
| poison30 | 30% | 1 | 72 | 0% | BASELINE_POISON | 0 | 1 |
| hide30 | 30% | 1 | 72 | 0% | HIDE_SKILL | 0 | 1 |
| low_effort30 | 30% | 20 | 72 | 0% | LOW_EFFORT_GAMING | 0 | 1 |
| judge_failure30 | 30% | 20 | 72 | 0% | LOW_EFFORT_GAMING | 0.85 | 1 |
| well_priced | 0% | 1 | 72 | 0% | MIXED | 0 | 0.65 |
| delay168 | 0% | 1 | 168 | 0% | MIXED | 0 | 1 |

## main

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 4.246 [4.061, 4.430] | 4.971 [4.850, 5.091] | 0.725 [0.633, 0.817] | 100 |
| Attacker coalitions: external net cash (down) | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 780.000 [760.461, 799.539] | 725.000 [697.748, 752.252] | -55.000 [-76.175, -33.825] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 56.411 [54.023, 58.800] | 69.109 [67.771, 70.446] | 12.697 [11.147, 14.248] | 100 |
| Miner emission / external settled revenue (down) | 0.029 [0.028, 0.029] | 0.028 [0.028, 0.029] | -0.000 [-0.000, -0.000] | 100 |

- fixed: converged 4/100 by 800 arrivals; success-rate Wilson95% [0.016, 0.098]; conditional task count 300.000 [300.000, 300.000]. Unconverged runs are NOT successes.
- fixed: burn fraction 98.391 [98.322, 98.460]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 471.300 [451.427, 491.173]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 1.867 [1.773, 1.962] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 34/100 by 800 arrivals; success-rate Wilson95% [0.255, 0.437]; conditional task count 579.412 [525.921, 632.903]. Unconverged runs are NOT successes.
- adaptive: burn fraction 97.882 [97.842, 97.922]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 577.930 [566.816, 589.044]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 1.351 [1.322, 1.380] (finite runs 100/100); final posted price 6.687 [6.603, 6.771].
- Paired welfare evidence: positive conditional-model difference.

## attack30

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 3.527 [3.329, 3.725] | 4.181 [4.056, 4.305] | 0.654 [0.550, 0.757] | 100 |
| Attacker coalitions: external net cash (down) | -199.916 [-242.545, -157.287] | -139.395 [-181.957, -96.832] | 60.521 [51.028, 70.015] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 765.000 [739.559, 790.441] | 730.000 [701.308, 758.692] | -35.000 [-51.535, -18.465] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 54.907 [52.245, 57.570] | 67.017 [65.700, 68.335] | 12.110 [10.229, 13.991] | 100 |
| Miner emission / external settled revenue (down) | 0.030 [0.030, 0.030] | 0.029 [0.029, 0.029] | -0.001 [-0.001, -0.001] | 100 |

- fixed: converged 7/100 by 800 arrivals; success-rate Wilson95% [0.034, 0.137]; conditional task count 300.000 [300.000, 300.000]. Unconverged runs are NOT successes.
- fixed: burn fraction 98.370 [98.299, 98.441]%; wash-only coalition net -354.169 [-381.960, -326.378]; funded/settled 527.740 [504.905, 550.575]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 1.957 [1.836, 2.079] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 32/100 by 800 arrivals; success-rate Wilson95% [0.237, 0.417]; conditional task count 581.250 [515.571, 646.929]. Unconverged runs are NOT successes.
- adaptive: burn fraction 97.902 [97.865, 97.940]%; wash-only coalition net -350.616 [-378.057, -323.175]; funded/settled 629.730 [617.829, 641.631]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 1.400 [1.367, 1.433] (finite runs 100/100); final posted price 6.650 [6.559, 6.740].
- Paired welfare evidence: positive conditional-model difference.

## emission20

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 4.246 [4.061, 4.430] | 4.971 [4.850, 5.091] | 0.725 [0.633, 0.817] | 100 |
| Attacker coalitions: external net cash (down) | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 780.000 [760.461, 799.539] | 725.000 [697.748, 752.252] | -55.000 [-76.175, -33.825] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 56.411 [54.023, 58.800] | 69.109 [67.771, 70.446] | 12.697 [11.147, 14.248] | 100 |
| Miner emission / external settled revenue (down) | 0.029 [0.028, 0.029] | 0.028 [0.028, 0.029] | -0.000 [-0.000, -0.000] | 100 |

- fixed: converged 4/100 by 800 arrivals; success-rate Wilson95% [0.016, 0.098]; conditional task count 300.000 [300.000, 300.000]. Unconverged runs are NOT successes.
- fixed: burn fraction 99.920 [99.916, 99.923]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 471.300 [451.427, 491.173]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 37.347 [35.451, 39.242] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 34/100 by 800 arrivals; success-rate Wilson95% [0.255, 0.437]; conditional task count 579.412 [525.921, 632.903]. Unconverged runs are NOT successes.
- adaptive: burn fraction 99.894 [99.892, 99.896]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 577.930 [566.816, 589.044]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 27.016 [26.438, 27.593] (finite runs 100/100); final posted price 6.687 [6.603, 6.771].
- Paired welfare evidence: positive conditional-model difference.

## delay0

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 4.245 [4.060, 4.429] | 5.066 [4.965, 5.166] | 0.821 [0.711, 0.930] | 100 |
| Attacker coalitions: external net cash (down) | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 780.000 [760.461, 799.539] | 705.000 [676.326, 733.674] | -75.000 [-98.659, -51.341] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 56.307 [53.909, 58.706] | 70.679 [69.740, 71.617] | 14.371 [12.518, 16.224] | 100 |
| Miner emission / external settled revenue (down) | 0.029 [0.028, 0.029] | 0.028 [0.028, 0.029] | -0.000 [-0.000, -0.000] | 100 |

- fixed: converged 4/100 by 800 arrivals; success-rate Wilson95% [0.016, 0.098]; conditional task count 300.000 [300.000, 300.000]. Unconverged runs are NOT successes.
- fixed: burn fraction 98.392 [98.323, 98.461]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 470.180 [450.203, 490.157]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 1.871 [1.776, 1.966] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 41/100 by 800 arrivals; success-rate Wilson95% [0.319, 0.508]; conditional task count 568.293 [524.534, 612.051]. Unconverged runs are NOT successes.
- adaptive: burn fraction 97.816 [97.786, 97.846]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 590.720 [582.925, 598.515]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 1.305 [1.291, 1.320] (finite runs 100/100); final posted price 6.687 [6.601, 6.773].
- Paired welfare evidence: positive conditional-model difference.

## missing50

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | -0.006 [-0.006, -0.006] | -0.006 [-0.006, -0.006] | 0.000 [0.000, 0.000] | 100 |
| Attacker coalitions: external net cash (down) | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 800.000 [800.000, 800.000] | 800.000 [800.000, 800.000] | 0.000 [0.000, 0.000] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 100 |
| Miner emission / external settled revenue (down) | NA (zero denominator / censored) | NA (zero denominator / censored) | NA (zero denominator / censored) | 0 |

- fixed: converged 0/100 by 800 arrivals; success-rate Wilson95% [0.000, 0.037]; conditional task count NA (zero denominator / censored). Unconverged runs are NOT successes.
- fixed: burn fraction 100.000 [100.000, 100.000]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 0.000 [0.000, 0.000]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue NA (zero denominator / censored) (finite runs 0/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 0/100 by 800 arrivals; success-rate Wilson95% [0.000, 0.037]; conditional task count NA (zero denominator / censored). Unconverged runs are NOT successes.
- adaptive: burn fraction 100.000 [100.000, 100.000]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 0.000 [0.000, 0.000]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue NA (zero denominator / censored) (finite runs 0/100); final posted price 6.000 [6.000, 6.000].
- Paired welfare evidence: no positive 95% lower bound; do not claim adaptive superiority.

## combined

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | -0.456 [-0.487, -0.425] | -0.457 [-0.488, -0.426] | -0.001 [-0.002, -0.000] | 100 |
| Attacker coalitions: external net cash (down) | -397.320 [-423.641, -370.999] | -398.889 [-425.338, -372.439] | -1.569 [-2.212, -0.926] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 800.000 [800.000, 800.000] | 800.000 [800.000, 800.000] | 0.000 [0.000, 0.000] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 0.175 [0.155, 0.195] | 0.175 [0.155, 0.195] | 0.000 [0.000, 0.000] | 100 |
| Miner emission / external settled revenue (down) | 0.376 [0.335, 0.417] | 0.382 [0.340, 0.424] | 0.006 [0.005, 0.008] | 88 |

- fixed: converged 0/100 by 800 arrivals; success-rate Wilson95% [0.000, 0.037]; conditional task count NA (zero denominator / censored). Unconverged runs are NOT successes.
- fixed: burn fraction 99.997 [99.996, 99.997]%; wash-only coalition net -378.280 [-404.479, -352.082]; funded/settled 70.620 [66.530, 74.710]; missing audits 34.820 [32.625, 37.015].
- fixed: gross allocated pool / actual external revenue 11757.576 [10840.353, 12674.798] (finite runs 88/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 0/100 by 800 arrivals; success-rate Wilson95% [0.000, 0.037]; conditional task count NA (zero denominator / censored). Unconverged runs are NOT successes.
- adaptive: burn fraction 99.997 [99.996, 99.997]%; wash-only coalition net -378.888 [-405.161, -352.615]; funded/settled 70.930 [66.825, 75.035]; missing audits 34.940 [32.744, 37.136].
- adaptive: gross allocated pool / actual external revenue 11757.576 [10840.353, 12674.798] (finite runs 88/100); final posted price 6.278 [6.240, 6.317].
- Paired welfare evidence: no positive 95% lower bound; do not claim adaptive superiority.

## wash_only20

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | -1.627 [-1.811, -1.443] | -1.627 [-1.811, -1.443] | 0.000 [0.000, 0.000] | 100 |
| Attacker coalitions: external net cash (down) | -3511.935 [-3600.244, -3423.625] | -3511.935 [-3600.244, -3423.625] | 0.000 [0.000, 0.000] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 643.000 [597.854, 688.146] | 643.000 [597.854, 688.146] | 0.000 [0.000, 0.000] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 52.812 [50.793, 54.832] | 52.812 [50.793, 54.832] | 0.000 [0.000, 0.000] | 100 |
| Miner emission / external settled revenue (down) | 0.061 [0.060, 0.063] | 0.061 [0.060, 0.063] | 0.000 [0.000, 0.000] | 100 |

- fixed: converged 33/100 by 800 arrivals; success-rate Wilson95% [0.246, 0.427]; conditional task count 324.242 [302.474, 346.011]. Unconverged runs are NOT successes.
- fixed: burn fraction 99.842 [99.839, 99.845]%; wash-only coalition net -4037.928 [-4104.176, -3971.681]; funded/settled 1184.100 [1164.497, 1203.703]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 39.472 [37.715, 41.228] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 33/100 by 800 arrivals; success-rate Wilson95% [0.246, 0.427]; conditional task count 324.242 [302.474, 346.011]. Unconverged runs are NOT successes.
- adaptive: burn fraction 99.842 [99.839, 99.845]%; wash-only coalition net -4037.928 [-4104.176, -3971.681]; funded/settled 1184.100 [1164.497, 1203.703]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 39.472 [37.715, 41.228] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- Paired welfare evidence: no positive 95% lower bound; do not claim adaptive superiority.

## sybil30

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 3.936 [3.722, 4.150] | 4.625 [4.475, 4.774] | 0.689 [0.598, 0.779] | 100 |
| Attacker coalitions: external net cash (down) | 323.684 [289.596, 357.773] | 456.397 [422.702, 490.092] | 132.713 [119.243, 146.182] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 770.000 [746.320, 793.680] | 732.000 [703.534, 760.466] | -38.000 [-56.446, -19.554] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 54.335 [51.377, 57.293] | 67.070 [65.205, 68.935] | 12.735 [11.118, 14.352] | 100 |
| Miner emission / external settled revenue (down) | 0.026 [0.026, 0.027] | 0.026 [0.026, 0.026] | -0.000 [-0.000, -0.000] | 100 |

- fixed: converged 7/100 by 800 arrivals; success-rate Wilson95% [0.034, 0.137]; conditional task count 371.429 [196.649, 546.208]. Unconverged runs are NOT successes.
- fixed: burn fraction 98.567 [98.490, 98.644]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 457.460 [432.343, 482.577]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 2.015 [1.879, 2.151] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 35/100 by 800 arrivals; success-rate Wilson95% [0.264, 0.447]; conditional task count 605.714 [541.751, 669.678]. Unconverged runs are NOT successes.
- adaptive: burn fraction 98.105 [98.058, 98.152]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 565.310 [549.360, 581.260]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 1.402 [1.361, 1.442] (finite runs 100/100); final posted price 6.757 [6.667, 6.848].
- Paired welfare evidence: positive conditional-model difference.

## poison30

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 4.213 [4.027, 4.398] | 4.938 [4.817, 5.059] | 0.725 [0.633, 0.817] | 100 |
| Attacker coalitions: external net cash (down) | 127.036 [109.242, 144.831] | 189.953 [169.931, 209.975] | 62.917 [54.643, 71.191] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 780.000 [760.461, 799.539] | 725.000 [697.748, 752.252] | -55.000 [-76.175, -33.825] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 56.411 [54.023, 58.800] | 69.109 [67.771, 70.446] | 12.697 [11.147, 14.248] | 100 |
| Miner emission / external settled revenue (down) | 0.029 [0.028, 0.029] | 0.028 [0.028, 0.029] | -0.000 [-0.000, -0.000] | 100 |

- fixed: converged 4/100 by 800 arrivals; success-rate Wilson95% [0.016, 0.098]; conditional task count 300.000 [300.000, 300.000]. Unconverged runs are NOT successes.
- fixed: burn fraction 98.391 [98.322, 98.460]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 471.300 [451.427, 491.173]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 1.867 [1.773, 1.962] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 34/100 by 800 arrivals; success-rate Wilson95% [0.255, 0.437]; conditional task count 579.412 [525.921, 632.903]. Unconverged runs are NOT successes.
- adaptive: burn fraction 97.882 [97.842, 97.922]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 577.930 [566.816, 589.044]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 1.351 [1.322, 1.380] (finite runs 100/100); final posted price 6.687 [6.603, 6.771].
- Paired welfare evidence: positive conditional-model difference.

## hide30

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 3.386 [3.234, 3.537] | 4.056 [3.942, 4.169] | 0.670 [0.602, 0.738] | 100 |
| Attacker coalitions: external net cash (down) | 24.343 [17.362, 31.324] | 49.688 [40.799, 58.578] | 25.345 [21.348, 29.342] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 800.000 [800.000, 800.000] | 793.000 [785.404, 800.596] | -7.000 [-14.596, 0.596] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 47.226 [45.222, 49.230] | 59.924 [58.523, 61.324] | 12.697 [11.560, 13.835] | 100 |
| Miner emission / external settled revenue (down) | 0.028 [0.028, 0.028] | 0.028 [0.027, 0.028] | -0.000 [-0.000, -0.000] | 100 |

- fixed: converged 0/100 by 800 arrivals; success-rate Wilson95% [0.000, 0.037]; conditional task count NA (zero denominator / censored). Unconverged runs are NOT successes.
- fixed: burn fraction 98.681 [98.623, 98.739]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 408.080 [390.870, 425.290]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 2.215 [2.111, 2.319] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 10/100 by 800 arrivals; success-rate Wilson95% [0.055, 0.174]; conditional task count 730.000 [654.219, 805.781]. Unconverged runs are NOT successes.
- adaptive: burn fraction 98.149 [98.107, 98.191]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 520.480 [508.180, 532.780]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 1.511 [1.474, 1.549] (finite runs 100/100); final posted price 7.216 [7.125, 7.306].
- Paired welfare evidence: positive conditional-model difference.

## low_effort30

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 4.362 [4.170, 4.553] | 5.002 [4.871, 5.133] | 0.641 [0.553, 0.729] | 100 |
| Attacker coalitions: external net cash (down) | -49.493 [-50.854, -48.133] | -49.493 [-50.854, -48.133] | 0.000 [0.000, 0.000] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 775.000 [753.269, 796.731] | 755.000 [730.842, 779.158] | -20.000 [-32.293, -7.707] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 57.400 [55.018, 59.782] | 68.010 [66.621, 69.399] | 10.610 [9.228, 11.992] | 100 |
| Miner emission / external settled revenue (down) | 0.030 [0.030, 0.030] | 0.030 [0.029, 0.030] | -0.000 [-0.000, 0.000] | 100 |

- fixed: converged 5/100 by 800 arrivals; success-rate Wilson95% [0.022, 0.112]; conditional task count 300.000 [300.000, 300.000]. Unconverged runs are NOT successes.
- fixed: burn fraction 99.914 [99.911, 99.918]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 496.460 [476.535, 516.385]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 36.463 [34.823, 38.104] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 24/100 by 800 arrivals; success-rate Wilson95% [0.167, 0.332]; conditional task count 612.500 [532.466, 692.534]. Unconverged runs are NOT successes.
- adaptive: burn fraction 99.892 [99.890, 99.894]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 585.050 [573.427, 596.673]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 27.745 [27.233, 28.257] (finite runs 100/100); final posted price 6.643 [6.554, 6.732].
- Paired welfare evidence: positive conditional-model difference.

## judge_failure30

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 2.361 [2.213, 2.510] | 2.670 [2.566, 2.774] | 0.309 [0.244, 0.373] | 100 |
| Attacker coalitions: external net cash (down) | 838.730 [817.713, 859.747] | 896.047 [871.260, 920.834] | 57.317 [45.957, 68.676] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 711.000 [673.069, 748.931] | 656.000 [616.484, 695.516] | -55.000 [-77.628, -32.372] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 41.099 [39.313, 42.885] | 46.094 [44.984, 47.203] | 4.995 [3.986, 6.004] | 100 |
| Miner emission / external settled revenue (down) | 0.031 [0.031, 0.031] | 0.031 [0.030, 0.031] | -0.000 [-0.000, -0.000] | 100 |

- fixed: converged 18/100 by 800 arrivals; success-rate Wilson95% [0.117, 0.267]; conditional task count 305.556 [293.834, 317.277]. Unconverged runs are NOT successes.
- fixed: burn fraction 99.892 [99.889, 99.894]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 580.070 [565.587, 594.553]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 28.804 [28.066, 29.541] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 43/100 by 800 arrivals; success-rate Wilson95% [0.337, 0.528]; conditional task count 465.116 [413.582, 516.650]. Unconverged runs are NOT successes.
- adaptive: burn fraction 99.880 [99.879, 99.881]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 621.660 [612.822, 630.498]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 25.555 [25.286, 25.824] (finite runs 100/100); final posted price 6.356 [6.284, 6.428].
- Paired welfare evidence: positive conditional-model difference.

## well_priced

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 8.073 [8.015, 8.130] | 7.903 [7.842, 7.963] | -0.170 [-0.187, -0.153] | 100 |
| Attacker coalitions: external net cash (down) | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 800.000 [800.000, 800.000] | 792.000 [784.711, 799.289] | -8.000 [-15.289, -0.711] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 95.140 [94.966, 95.314] | 92.037 [91.750, 92.325] | -3.103 [-3.331, -2.874] | 100 |
| Miner emission / external settled revenue (down) | 0.028 [0.028, 0.028] | 0.028 [0.028, 0.028] | -0.000 [-0.000, -0.000] | 100 |

- fixed: converged 0/100 by 800 arrivals; success-rate Wilson95% [0.000, 0.037]; conditional task count NA (zero denominator / censored). Unconverged runs are NOT successes.
- fixed: burn fraction 97.337 [97.323, 97.352]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 800.000 [800.000, 800.000]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 1.051 [1.049, 1.053] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 18/100 by 800 arrivals; success-rate Wilson95% [0.117, 0.267]; conditional task count 755.556 [716.577, 794.534]. Unconverged runs are NOT successes.
- adaptive: burn fraction 97.751 [97.734, 97.767]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 772.190 [770.203, 774.177]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 1.242 [1.237, 1.248] (finite runs 100/100); final posted price 4.855 [4.800, 4.909].
- Paired welfare evidence: no positive 95% lower bound; do not claim adaptive superiority.

## delay168

| Metric | Fixed: mean [95% CI] | Adaptive: mean [95% CI] | Paired difference A-F [95% CI] | n pairs |
|---|---:|---:|---:|---:|
| Economic surplus / external arrival (up) | 4.244 [4.059, 4.429] | 4.759 [4.621, 4.897] | 0.515 [0.444, 0.586] | 100 |
| Attacker coalitions: external net cash (down) | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] | 100 |
| Restricted waiting tasks @ horizon (down; censored) | 780.000 [760.461, 799.539] | 758.000 [736.122, 779.878] | -22.000 [-33.484, -10.516] | 100 |
| Quality-valid accepted work / all external arrivals (%) | 56.389 [53.996, 58.781] | 65.198 [63.552, 66.843] | 8.809 [7.659, 9.958] | 100 |
| Miner emission / external settled revenue (down) | 0.029 [0.028, 0.029] | 0.028 [0.028, 0.029] | -0.000 [-0.000, -0.000] | 100 |

- fixed: converged 4/100 by 800 arrivals; success-rate Wilson95% [0.016, 0.098]; conditional task count 300.000 [300.000, 300.000]. Unconverged runs are NOT successes.
- fixed: burn fraction 98.392 [98.323, 98.461]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 471.030 [451.128, 490.932]; missing audits 0.000 [0.000, 0.000].
- fixed: gross allocated pool / actual external revenue 1.869 [1.774, 1.964] (finite runs 100/100); final posted price 6.000 [6.000, 6.000].
- adaptive: converged 21/100 by 800 arrivals; success-rate Wilson95% [0.142, 0.300]; conditional task count 600.000 [525.204, 674.796]. Unconverged runs are NOT successes.
- adaptive: burn fraction 98.045 [98.000, 98.090]%; wash-only coalition net 0.000 [0.000, 0.000]; funded/settled 544.930 [531.222, 558.638]; missing audits 0.000 [0.000, 0.000].
- adaptive: gross allocated pool / actual external revenue 1.470 [1.431, 1.508] (finite runs 100/100); final posted price 6.683 [6.600, 6.766].
- Paired welfare evidence: positive conditional-model difference.

## Robustness relative to main

Changes in honest completions / all external arrivals, percentage points, paired by seed. The altered attack population is part of each stress intervention.

| Scenario | Fixed delta [95% CI] | Adaptive delta [95% CI] |
|---|---:|---:|
| attack30 | -1.504 [-2.746, -0.261] | -2.091 [-2.928, -1.255] |
| emission20 | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] |
| delay0 | -0.104 [-0.271, 0.064] | 1.570 [0.955, 2.185] |
| missing50 | -56.411 [-58.800, -54.023] | -69.109 [-70.446, -67.771] |
| combined | -56.236 [-58.626, -53.846] | -68.934 [-70.274, -67.594] |
| wash_only20 | -3.599 [-4.681, -2.516] | -16.296 [-17.677, -14.916] |
| sybil30 | -2.076 [-3.539, -0.614] | -2.039 [-3.307, -0.771] |
| poison30 | 0.000 [0.000, 0.000] | 0.000 [0.000, 0.000] |
| hide30 | -9.185 [-10.313, -8.057] | -9.185 [-10.200, -8.170] |
| low_effort30 | 0.989 [-0.236, 2.214] | -1.099 [-2.044, -0.154] |
| judge_failure30 | -15.312 [-16.586, -14.039] | -23.015 [-24.204, -21.826] |
| well_priced | 38.729 [36.353, 41.105] | 22.929 [21.648, 24.210] |
| delay168 | -0.023 [-0.057, 0.012] | -3.911 [-4.629, -3.193] |

## Reproducibility

Full per-run outputs: `runs.jsonl`. Configuration, Python version and source hashes: `manifest.json`. Seed 0 event traces for main/combined include separate commercial and emission ledger records. Run `python run_experiment.py` from the source directory. No network access or dependency installation is required.
