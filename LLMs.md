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

支持读取网页的工具可以直接使用索引链接。如果 AI 无法访问本机地址，请把相应文件作为附件，或让本地助手读取已安装的 sgo-ui 包内文件。

> 请先核对 sgo-ui 的安装版本，再从 registry.json 查找 button/Basic。用 Vue 3 实现一个带加载反馈的下载按钮，列出用到的公开属性和样式入口。
