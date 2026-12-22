# SGO UI · LLMs.txt

把 llms.txt 提供给 AI 编程工具，帮助它找到当前版本的组件、接口和示例。先读取索引，再按任务选择资料。

## 可用资源

- [llms.txt](./llms.txt) — 查找组件和文档入口
- [ai/search-index.json](./ai/search-index.json) — 按用途筛选组件，按 detailPath 读取单组件 Markdown
- [DESIGN.md](./DESIGN.md) — 了解 SGO 的配色、排版和交互规范
- [llms-semantic.md](./llms-semantic.md) — 核对公开接口、组件选型与 CLI 用法
- [llms-full.txt](./llms-full.txt) — 查阅完整文档和 Vue 示例，适合本地检索
- [registry.json](./registry.json) — 通过程序查询组件数据和示例源码

## 如何使用

在线使用时，提供 llms.txt 的完整网址。离线使用时，解压资源页的 sgo-docs.zip，保留目录结构，让助手从 ai/search-index.json 的 detailPath 找到对应组件。只支持附件的客户端可直接上传相关组件的 Markdown。先核对项目版本，再要求助手列出示例来源和验证结果。

> 请先核对 sgo-ui 的安装版本，再从 registry.json 查找 button/Basic。用 Vue 3 实现一个带加载反馈的下载按钮，列出用到的公开属性和样式入口。
