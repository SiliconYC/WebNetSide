# WebNetSide 游戏大厅

catalog.json 管理已发布条目。每款游戏的 adapter/release.py 定义公开文件白名单。build.py 将大厅和每个条目的产物组装为独立路径，检查入口、编号与 slug。构建需要 Python 3.11+ 与 Git。以下命令在仓库根目录执行，输出目录须为空或不存在。

```sh
python simulation/site/build.py public/WebNetSide
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

打开 [本地大厅](http://127.0.0.1:8000/WebNetSide/) 或 [本地 G001](http://127.0.0.1:8000/WebNetSide/games/g001-subnet-market/)。先在投影机打开并检查切片、两条资金通道、销毁、审核、冷启动结果和三个失败现场。演出时保留本机服务。无第三方 CDN，打开原始报告链接需要网络。没有承诺公网首次离线访问。

## 发布

[正式大厅](https://siliconyc.github.io/WebNetSide/) · [G001](https://siliconyc.github.io/WebNetSide/games/g001-subnet-market/) · [当前版本与校验清单](https://siliconyc.github.io/WebNetSide/release.json)

首次上线已通过 [Pages 构建](https://github.com/SiliconYC/WebNetSide/actions/runs/49086792033)。gh-pages 的构建由 GitHub Pages 自带流程触发，dev 更新后需另外构建并发布。

从干净的 dev 提交构建。将 public/WebNetSide/ 内的文件作为 gh-pages 分支根目录，以普通快进提交更新，保留 .nojekyll。GitHub Pages 使用该分支根目录。release.json 记录源码 SHA 与逐文件校验值。发布前检查新增、删除与未跟踪文件，只提交构建目录内容。禁止将仓库根、私有经营构建、日志或 Python 环境提交到发布分支。发布后核查 Pages 构建结果、两个入口和版本清单。

## 本地经营实验版

需要原始五个 Python 模块与 npm 的 pyodide@0.26.4。下列 m1 为自行持有的源包目录。本地构建有独立输出，不作为 Pages 发布源。

```sh
npm install --no-save --ignore-scripts pyodide@0.26.4
python simulation/games/g001-subnet-market/adapter/local.py m1 node_modules/pyodide private-preview/WebNetSide
python -m http.server 8001 --bind 127.0.0.1 --directory private-preview
```

打开 [本地八周经营](http://127.0.0.1:8001/WebNetSide/games/g001-subnet-market/#sandbox)。局内可暂停推进、单步、推进一天、一周或快进。人工模式仅在原插件提出有效更新时允许采纳或暂缓。最后一期会等审核清算完毕，终局显示同种子对照与 JSON 下载。刷新不保留经营局。测试方法见 [G001 测试](../games/g001-subnet-market/tests/README.md)。
