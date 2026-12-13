# PLAN-002 多游戏 GitHub Pages 发布规划

- 状态：PROPOSED（未配置）
- 日期：2026-12-13（依据 ADR-002 修订）
- 来源：仓库所有者提出多个游戏独立公开访问；[ADR-002](../20-design/ADR-002-multi-game-pages.md)
- 适用：simulation/site 门户与各游戏的静态构建产物

## 站点与路由

一仓库一站点承载多款独立游戏；不是一个仓库只能有一个游戏。根目录为大厅；未来路径示例（非已上线 URL）：

- /WebNetSide/ — 游戏大厅，列表、状态、版本及进入链接
- /WebNetSide/games/g001-subnet-market/ — G001 独立游戏
- /WebNetSide/games/<future-slug>/ — 后续游戏

实际基路径由发布配置决定，不硬编码域名或假定根路径部署。游戏链接回大厅，独立页面直接打开、刷新均有效。未发布项不可点击或标记开发中。

## 构建与发布边界

各游戏源码位于 simulation/games/<slug>，其专属 UI、适配、资源与版本独立。simulation/site 只组合大厅及游戏静态输出；共享 Python/ABS 构建依赖来自唯一源文件，不分叉。生成发布目录应包含根入口、游戏子目录及经审计公开资源、清单；不要发布 docs、完整源码仓库、未筛选运行日志、私人素材或凭据。静态 Pages 不提供服务器端 Python。实时游戏优先使用经验证的浏览器 Python worker；只读回放是降级方案，不能标称实时。

源码、文档及未来发布工作流最终进入 dev。推荐日后用独立 Pages artifact 发布流程，部署前确认权限与配置；不以 docs/ 作为发布目录，不在此阶段创建 gh-pages、工作流、HTML 或启用 Pages。每次发布记录 source commit、游戏版本、核心版本、数据/证据版本和产物哈希。

## 大厅和独立版本

站点清单每项至少 game_id、slug、title、description、version、status、entry、evidence_label；检查 slug/ID 唯一、入口存在、只发布允许项。游戏不依赖彼此的 UI/存储。更新单个游戏不得破坏其他深链接，移除已发布游戏需保留说明页或迁移路径。共享资源只在实际复用时提取。

## 发布验收

检查项目路径、子路径直达/刷新、回大厅、移动/键盘操作、worker 加载失败降级、不同游戏状态隔离、公开数据许可与隐私、版本一致性。固定/动态结果、配对置信区间、Burn、风险和未收敛需有可追溯来源。G001 游戏需求见 [完整需求包](../60-games/g001-subnet-market/README.md)。

官方参考：[GitHub Pages 创建站点](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)、[发布源配置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)、[Pyodide worker](https://pyodide.org/en/stable/usage/webworker.html)。具体 runtime 版本及兼容性在实施时固定并测试。
