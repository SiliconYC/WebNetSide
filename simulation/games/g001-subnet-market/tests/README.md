# 验证

在仓库根目录安装 Playwright 和 Chromium 后运行以下命令。可用 CHROMIUM 环境变量指定已有浏览器路径。

```sh
python -m pip install playwright
python -m playwright install chromium
python simulation/games/g001-subnet-market/tests/check.py
```

check.py 在临时目录组装 /WebNetSide/，检查归档关键数值、刷新、断网交互、双账本、独立审核、跳转和 14 个归档场景。equivalence.py 需要把五模块目录加入 PYTHONPATH，使用 Python 3.11 且不可关闭断言。它比较 14 个场景 × 3 个种子 × 全采纳与全暂缓，并检查过期决策、单步、按日、按周、快进和清算。浮点值在同一 Python 环境直接比较。
