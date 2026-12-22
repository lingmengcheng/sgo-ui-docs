var e=`# SGO UI 版本记录

## 0.1.0-alpha.5

新增产品首页与 AI 指南。CLI 和 MCP 支持业务场景、组件推荐、模板结构与版本比较。提供 TS 和 JS 场景模板、轻量索引及独立组件文档。修复项目扫描误报本地递归组件的问题。
## 0.1.0-alpha.4

Link 的默认交互色与链接按钮统一。Text 的展开和收起使用文字按钮反馈，正文保持静态。组件页新增标题分隔线。

## 0.1.0-alpha.3

补充 npm 包名、品牌关键词和安装说明，增加 npm 直达链接。

## 0.1.0-alpha.2

首个公开预览版本，面向 Vue 3.5 项目。提供 66 个组件、按需加载、主题配置、TypeScript 声明及开发工具。

预览期间 API 可能调整，建议试用项目锁定具体版本。
`.split(/^## /m).slice(1).map(e=>{let[t,...n]=e.trim().split(`
`);return{version:t,paragraphs:n.join(`
`).trim().split(/\n{2,}/)}});function t(){let[,t,n]=location.hash.split(`/`);return t===`changelog`?e.find(e=>e.version===n)?.version:void 0}export{t as n,e as t};