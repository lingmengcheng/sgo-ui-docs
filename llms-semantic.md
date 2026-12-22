# SGO UI 0.1.0-alpha.5
# SGO UI 开发工具

## 从组件页复制给 AI

组件标题旁的「复制给 AI」菜单用于基础用法。需要指定示例时，可在示例工具栏选择 TS 或 JS，复制源码后附在提示词中。复制提示词只提供任务、组件、版本和文档链接，可在粘贴后补充文件位置和验收条件。打开 ChatGPT 或 Claude 会复制提示词，需自行粘贴发送。

需要完整工程时选择「复制完整代码包」或「下载 ZIP」，解压后运行 `npm install` 和 `npm run dev`。助手无法访问文档时可粘贴页面 Markdown。项目长期使用可安装 Skills，需动态查询本地 API 时再接入 MCP。

## 本地安装

使用 Node 22.12+ 与 pnpm。在仓库执行 `pnpm install --frozen-lockfile`、`pnpm build`、`npm pack`。将生成的 tgz 通过 `pnpm add /绝对路径/sgo-ui-0.1.0-alpha.5.tgz` 安装到 Vue 3.5 项目。未公开发布时请使用本地包。

| 工具 | 安装到 Vue 3.5 项目 | 检查安装 |
| --- | --- | --- |
| npm | `npm install ./sgo-ui-0.1.0-alpha.5.tgz` | `npm exec -- sgo doctor` |
| pnpm | `pnpm add ./sgo-ui-0.1.0-alpha.5.tgz` | `pnpm exec sgo doctor` |
| Yarn | `yarn add file:./sgo-ui-0.1.0-alpha.5.tgz` | `yarn sgo doctor` |

也可直接用 npx 从压缩包创建项目。把 `--pm npm` 换成 `--pm pnpm` 或 `--pm yarn` 可切换安装提示。进入新目录后用所选工具执行 `install` 和 `run dev`。安装依赖前请保留原路径下的压缩包。

```sh
npx --yes --package=./sgo-ui-0.1.0-alpha.5.tgz sgo init my-app Button --tarball ./sgo-ui-0.1.0-alpha.5.tgz --pm npm
```

将表中的 `doctor` 换成 `skills install codex` 或 `mcp` 即可安装 Skills 或启动 MCP。Yarn PnP 项目请在项目根目录通过 `yarn sgo mcp` 启动。

## 按需导入

```ts
import { SgoButton } from 'sgo-ui'
import 'sgo-ui/components/SgoButton.css'
```

组件 CSS 包含基础主题及依赖样式。使用完整的 `sgo-ui/style.css` 时跳过单组件 CSS。依赖同一个库实例以共享注入上下文。动态加载使用 `defineAsyncComponent(() => import('sgo-ui/components/SgoTable').then(m => m.default))`，配套导入表格样式。服务和指令使用顶层命名导出与完整样式。

可选的自动导入需在宿主项目安装 unplugin-vue-components。Vite 插件示例见下方。

```ts
import Components from 'unplugin-vue-components/vite'
import { SgoResolver } from 'sgo-ui/resolver'
export default { plugins: [Components({ resolvers: [SgoResolver()] })] }
```

已有 Vue 插件时将 Components 追加到 plugins。已引入完整样式可传 `SgoResolver({ styles: false })`。

## CLI

在安装包的项目目录使用下列命令。源码仓库可用 `node bin/sgo.mjs` 替代 `pnpm exec sgo`。

```sh
pnpm exec sgo doctor
pnpm exec sgo list
pnpm exec sgo search 按钮
pnpm exec sgo info Button
pnpm exec sgo example button/Basic
pnpm exec sgo import TreeSelect
pnpm exec sgo init my-app Button Input
```

init 在新目录生成独立 Vite 项目，已存在的目录会拒绝写入。未发布版本可在创建时运行 `pnpm exec sgo init my-app Button --tarball ./sgo-ui-0.1.0-alpha.5.tgz`，避免首次安装查询 npm。进入项目后执行 `pnpm install`，再运行 `pnpm dev` 或 `pnpm build`。doctor 检查版本、Vue 解析、组件入口和示例引用。

## 开发助手

文档站和包根目录提供 `llms.txt`、`llms-full.txt`、`llms-semantic.md` 和 `registry.json`。优先读取索引，按组件名查找实际 props、事件、插槽和示例。声明文件是签名的最终依据。示例中的图片路径需要替换为应用资源。

MCP 使用本地标准输入输出。将下例的路径替换为应用中的实际安装路径。

```json
{
  "mcpServers": {
    "sgo-ui": {
      "command": "node",
      "args": ["/absolute/path/node_modules/sgo-ui/bin/sgo.mjs", "mcp"]
    }
  }
}
```

search、info、example 和 import 均接收字符串 query。先用 search 找到候选组件，再用 info 查属性与示例标识，最后通过 example 取源码。工具只读取本包生成的清单，无需密钥，不调用模型或上传业务数据。

## 使用 Skill 自带工具搜索与下载

在文档站的资源页下载 sgo-ui.zip 或 sgo-skills.zip。将需要的 Skill 文件夹放进下表对应的项目目录，保留 scripts 和 agents 子目录。也可以通过下节命令安装。重载客户端，在应用根目录运行以下示例。非 Codex 用户请替换 .agents/skills 路径。

```sh
node .agents/skills/sgo-ui/scripts/sgo.mjs search 按钮
node .agents/skills/sgo-ui/scripts/sgo.mjs show Button
node .agents/skills/sgo-ui/scripts/sgo.mjs pull Button --out src/ui/button.ts
node .agents/skills/sgo-ui/scripts/sgo.mjs pull button/Basic --out src/examples/Basic.vue
```

前两步查组件和示例标识。后两步按需选用。组件入口导出 SgoButton 并加载配套 CSS，可从 src/App.vue 使用 `import { SgoButton } from './ui/button'`。示例保留原始包导入，需在项目中加载 sgo-ui/style.css。JavaScript 项目在 pull 后追加 `--lang js`，入口文件改用 .js。

默认读取当前项目安装的公开清单。使用离线包时，在命令末尾添加 `--registry docs/registry.json` 并替换为可信清单的实际路径。输出路径相对项目根目录，不覆盖已有文件。工具不会自动安装依赖、执行示例或复制组件内部实现。旧版本缺少脚本时可单独下载新版 Skill，或执行 `pnpm exec sgo import Button` 查询导入语句。

## 项目级 Skills

在应用目录执行下面任意一条安装命令。工具只写入指定项目。相同内容可重复安装，有冲突时保留原文件并报错。

```sh
pnpm exec sgo skills list
pnpm exec sgo skills install codex
pnpm exec sgo skills install claude
pnpm exec sgo skills install cursor
```

使用 `sgo skills targets` 查看安装目标。按客户端选择一项，执行 `sgo skills install 目标名`。请使用支持项目级 Skills 的客户端版本。

| 客户端 | 目标名 | 项目目录 |
| --- | --- | --- |
| Codex | `codex` | `.agents/skills` |
| Claude Code | `claude` | `.claude/skills` |
| Cursor | `cursor` | `.cursor/skills` |
| GitHub Copilot | `copilot` | `.github/skills` |
| Gemini CLI | `gemini` | `.gemini/skills` |
| OpenCode | `opencode` | `.opencode/skills` |
| Windsurf | `windsurf` | `.windsurf/skills` |
| Cline | `cline` | `.cline/skills` |
| Roo Code | `roo` | `.roo/skills` |
| TRAE | `trae` | `.trae/skills` |
| Qwen Code | `qwen` | `.qwen/skills` |

可在目标名称后指定目录。重新加载客户端后，使用 sgo-ui 开发页面、查询 API 与设计变量，或用 sgo-migrate 审查升级问题。用 sgo-page 生成和验证组合页面。三套指引也通过 MCP prompts/list 与 prompts/get 提供。推理、文件编辑及模型费用由使用者选择的客户端管理。

## 离线查询与项目分析

```sh
pnpm exec sgo version
pnpm exec sgo doc Button
pnpm exec sgo token color-primary --format json
pnpm exec sgo semantic
pnpm exec sgo usage src
pnpm exec sgo lint src
pnpm exec sgo migrate src
pnpm exec sgo migration
```

version 显示当前包版本和更新记录。info 中的 version 代表这份清单所属版本。token 返回变量原始声明、文件和选择器，实际值由 CSS 层叠决定。doc、token 和已有四个查询工具均接受 MCP 字符串参数 query。design、semantic、version、migration 无需参数。MCP 服务只读，项目扫描和安装仅由 CLI 执行。

usage 统计 Vue 单文件组件模板里静态出现的组件标签和属性。lint 标出缺少必需属性、未知属性、已知迁移规则和解析问题。migrate 仅报告可识别的迁移项与解析问题，不写文件。诊断返回文件、行列和建议。可传文件或目录，省略时扫描当前目录。跳过隐藏目录、依赖、构建目录和符号链接。动态参数、对象绑定、预处理模板和渲染函数可能无法静态判断。dynamic 是跳过的动态绑定或解析受限项数量。透传属性可能需要人工确认。请另行运行项目类型检查。

一般命令可用 --format json。成功退出码为 0，发现诊断返回 1，命令执行失败返回 2。版本迁移依据随包文档，尚未提供任意历史版本切换。

## 选择 TypeScript 或 JavaScript

在终端执行 `sgo init`，依次填写项目目录、开发语言、包管理器与按需组件。可输入选项编号或缩写，回车接受默认值。向导默认 TypeScript，非交互脚本未指定语言时沿用 JavaScript。使用本地包时保留 --tarball 参数。

```sh
sgo init --interactive --tarball ./sgo-ui-0.1.0-alpha.5.tgz
sgo init dashboard Button Input --lang ts --pm pnpm --tarball ./sgo-ui-0.1.0-alpha.5.tgz
sgo init portal Button --lang js --pm npm --tarball ./sgo-ui-0.1.0-alpha.5.tgz
sgo example button/Sizes --lang js
```

进入生成的目录后安装依赖并运行 dev。TS 模板附带 tsconfig.json，build 会先执行 vue-tsc。示例卡片的 TS / JS 按钮组同步控制查看、编辑、预览与复制，两份草稿互相独立，编辑器在新标签页打开，重置只影响当前语言，刷新后草稿清空。仅配置公开源码地址后才显示 GitHub 编辑入口。

## 按业务用途检索与升级检查

先用 `pnpm list sgo-ui` 核实版本。客户端可调用 MCP 的 recommend（query 和可选 limit）、semantic（可选 query）和 changelog（from 与 to）。命令行等价用法如下。

```sh
pnpm exec sgo recommend "查询列表" --limit 4
pnpm exec sgo semantic Button
pnpm exec sgo changelog --from 0.1.0-alpha.3 --to 0.1.0-alpha.4
```

推荐按组件名和预设用途词命中数排序，返回命中词和示例标识，支持 1 到 10 项。无匹配时改用 search 查询属性或名称。离线可读包内 public/ai/search-index.json。在线从文档站根目录读取 ai/search-index.json，按相对于站点根目录的 detailPath 读取单组件 Markdown。结构来自静态 Vue 模板，未展开子组件，内部类名不保证跨版本稳定。

升级记录不含起始版本，包含目标版本。apiChanges 按组件、公开类型和导出清单比较两端摘要，空数组表示清单一致，null 表示缺少历史记录。摘要包含注释，不能据此判断破坏性变化或运行时行为。维护者用 `node scripts/api-snapshot.mjs 版本 dist/api.json` 记录发布清单。

## 从组合示例创建项目

先运行 `pnpm exec sgo scene` 浏览场景。支持 qr（品牌二维码）、list（分页列表）、review（可编辑表格）、permissions（权限树）、remote（成员搜索）、edit（编辑抽屉）、form（表单校验）、locale（语言切换）和 virtual（万行表格）。MCP 的 scene 工具接受可选的 query 场景标识。

```sh
pnpm exec sgo scene list
pnpm exec sgo recommend "部门权限 批量 分页" --exclude Switch --limit 4
pnpm exec sgo init my-list --scene list --skills codex --lang ts --pm pnpm
cd my-list
pnpm install
pnpm run dev
```

场景模板复用库内示例，使用完整样式入口和本地数据。接入业务前按生成目录的 README 调整数据源和权限。将 ts 换成 js 可生成 JavaScript。已有项目用 skills install 安装指引，无需重新初始化。省略 --skills 可单独创建页面，--scene 与手动组件列表互斥。

recommend 优先匹配名称和用途，再补充相关场景的配套组件。--exclude 可重复传入组件名、用途词或场景 ID，MCP 使用 exclude 字符串数组。排除场景将过滤所有参与该场景的候选，示例仍保留完整源代码。轻量索引的字段定义见站点 ai/search-index.schema.json。

semantic 的 bindings 和 condition 用于定位无障碍属性、浮层目标与条件渲染表达式。表达式仅供参考，动态值需在目标页面验证。版本差异 fields 返回属性、事件、插槽和公开成员的增删改与风险提示。字段值为 null 表示没有可比较的两端详情。重命名、默认值和实际行为需结合迁移说明复核。

## 按组件组合获取 AI 上下文

运行 `pnpm exec sgo context "查询列表和编辑抽屉" --lang ts`，或向 MCP 的 `context` 工具传入 `{"query":"qr","lang":"js"}`。结果包含当前包版本、匹配场景的源码、组件属性、事件、插槽和建议检查命令。多个场景分别返回，合并时共享行标识和数据源。命令只读取本地资料，生成页面后还需在项目中运行检查与构建。

## 可编辑表格

使用 `pnpm exec sgo context review --lang ts` 读取本地版本的 API、主题变量和场景源码。执行 `pnpm exec sgo init live-app --scene review --lang js` 可创建独立项目。MCP context 支持同样的 query 和 lang。lint 检查 Vue 样式块中的常用主题变量引用，项目自定义变量可使用 CSS 回退值。动态表达式和外部数据仍需项目类型检查及运行验证。

## 检查与修复

运行 `pnpm exec sgo fix src` 预览属性名迁移，添加 `--write` 写入。仅处理显式导入的 SgoLoading 上的 spinning、description 和 custom-class，跳过动态属性名、批量绑定与目标属性冲突。修复后运行 lint 和项目构建。不会改写业务表达式。

维护者可以用 `pnpm check:generation codex` 调用本机已登录的客户端，根据当前版本的开关属性生成 Vue 页面，运行 lint、Vite 构建和浏览器交互。也提供 claude 和 gemini 命令行入口。真实调用消耗对应账户额度，不随常规测试运行。


## 原生 React Beta

原生包支持 React 18.2+ 和 19，使用同版本 React DOM。运行时无需 Vue 和 Veaury。Beta 阶段建议锁定版本。

```sh
npm install sgo-ui-react@0.1.0-beta.1
# 或
pnpm add sgo-ui-react@0.1.0-beta.1
# 或
yarn add sgo-ui-react@0.1.0-beta.1
```

```tsx
import { useState } from 'react'
import { SgoSegmented, SgoCard } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export function Report() {
  const [period, setPeriod] = useState('本周')
  return <SgoCard title="统计周期">
    <SgoSegmented aria-label="周期" options={['本周','本月']} value={period} onChange={setPeriod}/>
    <output>{period}</output>
  </SgoCard>
}
```

### 从原适配入口迁移

- 组件从 `sgo-ui-react` 导入。全局引入一次 `sgo-ui-react/style.css`。如果没有其他 Vue 组件，移除旧样式与桥接依赖。
- 文本输入和分段器使用 `value` 或 `defaultValue`。开关、复选框使用 `checked` 或 `defaultChecked`。回调 `onChange` 接收值。受控用法需在回调中更新状态。
- 弹窗用 `open` 和 `onOpenChange`。默认插槽改为 children，具名内容通过 React 节点传入。表格传 `rowKey={row => row.id}`，列使用 `key`、`title`、`render(row, index)`。
- React DOM 可直接使用 renderToString 和 hydrateRoot。服务端和浏览器的初始数据需一致。浮层在挂载后启用浏览器原生对话框行为。

每个组件都有可运行示例，支持 TSX 和 JSX。运行以下命令查看示例或按组件创建项目。使用 Node.js 22.12 或更高版本。

```sh
npx --yes --package=sgo-ui-react@0.1.0-beta.1 sgo-react list
npx --yes --package=sgo-ui-react@0.1.0-beta.1 sgo-react example TreeSelect
npx --yes --package=sgo-ui-react@0.1.0-beta.1 sgo-react init my-app --lang ts --example Table
cd my-app
npm install
npm run dev
```

已有 React 项目可直接在组件文档中打开「React 示例」，在线切换 TSX 和 JSX。编辑器按框架、文件与语言分别保存草稿。CLI 可选 `--lang js` 生成 JSX。原生包的类型声明需要 TypeScript 5.4 及以上版本。

- Table 使用 `columnOrder` 和 `onColumnsChange` 控制列顺序，支持拖拽和左右移动按钮。`fixed` 与 `width` 配合固定列。`editor` 回调提供提交和取消方法，调用方用 `onEdit` 更新数据。筛选与分页在本地计算。
- TreeSelect 开启 `searchable` 搜索、`multiple` 多选、`allowClear` 清空。单选清空为 undefined，多选为 []。
- DatePicker 开启 `range` 时值为两个日期字符串，未填写的端点为空字符串。支持 min、max、disabledDate 和方向键。时间及日期时间面板使用浏览器控件。
- 原生 Link 和 Vue Link 默认在悬停或键盘聚焦时显示下划线。保持无下划线请传入布尔值 false。

在仓库根目录执行 `pnpm build:react` 和 `npm pack ./packages/react` 生成独立压缩包。运行 `pnpm check:react-native` 验证 React 18 和 19。

## 旧版 React 适配入口（兼容）

在已有 React 18 或 19 项目中，React DOM 应与 React 同版本。npm 公开版 `sgo-ui@0.1.0-alpha.5` 缺少 React 入口。请将包含 `sgo-ui/react` 的本地构建包放至项目根目录，任选一条命令。拥有源码的维护者可运行 `pnpm build` 和 `npm pack --ignore-scripts` 生成该包。

```sh
npm install ./sgo-ui-0.1.0-alpha.5.tgz vue@^3.5 veaury@^2.6.3
pnpm add ./sgo-ui-0.1.0-alpha.5.tgz vue@^3.5 veaury@^2.6.3
yarn add ./sgo-ui-0.1.0-alpha.5.tgz vue@^3.5 veaury@^2.6.3
```

本地构建包的 `sgo-ui/react` 入口通过 Veaury 复用 Vue 组件，适用于已有 React DOM 项目。安装本地 tgz、Vue 3.5 和 veaury 2.6.3。Vue 用户无需安装 React。请在客户端引入样式。

```tsx
import { useState } from 'react'
import { SgoButton, SgoSwitch } from 'sgo-ui/react'
import 'sgo-ui/style.css'

export default function Example() {
  const [enabled, setEnabled] = useState(false)
  return <><SgoButton onClick={() => setEnabled(!enabled)}>切换</SgoButton>
    <SgoSwitch v-model={[enabled, setEnabled]} /></>
}
```

组件属性和事件沿用 Vue 契约。适配入口不包含 Vue 指令、服务或插件。服务端渲染与复杂插槽见下方示例。跨框架上下文需要显式传参。旧版适配入口不用于新建 React 项目。

### React 具名插槽与作用域插槽

在 React 客户端用 `v-slots` 传入 React 节点或返回节点的函数。表格的列名需要与插槽后缀一致。

```tsx
import { SgoCard, SgoTable, SgoButton } from 'sgo-ui/react'

export function Members() {
  return <SgoCard v-slots={{
    header: <strong>成员</strong>,
    default: () => <SgoTable columns={[{ prop: 'name', label: '姓名' }]}
      data={[{ id: 1, name: '林' }]}
      v-slots={{ 'cell-name': ({ row }) => <SgoButton>{row.name}</SgoButton> }} />
  }} />
}
```

### React 首屏渲染

普通适配入口在浏览器中挂载。需要首屏 HTML 时，使用下列独立入口。服务器和浏览器共享同一个 Vue 渲染函数，React 负责外层容器。两个环境都需使用相同的初始数据。

```ts
// view.ts
import { h } from 'vue'
import { SgoButton } from 'sgo-ui'
export const view = (onClick?: () => void) => h(SgoButton, { onClick }, () => '确认')
```

```ts
// 仅在服务端加载，通过框架的数据加载机制传递快照
import { renderSgo } from 'sgo-ui/react/server'
import { view } from './view'
export const load = () => renderSgo('confirm', () => view())
```

```tsx
// React 首屏与浏览器共用的组件
import { SgoIsland, type SgoSnapshot } from 'sgo-ui/react/island'
import { view } from './view'
import 'sgo-ui/style.css'
export function Confirm({ snapshot }: { snapshot: SgoSnapshot }) {
  return <SgoIsland key={snapshot.id} snapshot={snapshot}
    render={() => view(() => console.log('确认'))} />
}
```

每个实例使用唯一标识，替换快照时更换标识。快照包含 HTML，仅可传入可信服务端生成的结果。禁止将用户提供的 HTML 或请求体直接作为快照。文档使用 UTF-8，保留 Vue 注释节点。浮层在客户端挂载后打开。该模式内部使用 Vue 插槽，不能直接传递 JSX 插槽或跨边界共享 React Context。

# SGO UI 业务项目选型规范

适用于使用 sgo-ui 的 Vue 3 项目。先读业务仓库的约定，确认实际安装版本、已有业务封装和样式入口，再按需求查下表。

## 实现前

1. 先判断用户在输入、切换视图、执行命令还是阅读结果。确认数据形态、是否多选、是否立即生效、能否取消。需求存在歧义且会改变提交数据时，先确认业务约定。
2. 从 `sgo-ui` 按需导入，按需样式与完整样式二选一，见[工具指南](tooling.md)。优先沿用项目已有的 SgoConfigProvider 和业务组件，避免页面重复注册插件。
3. 根据表格核对同目录的文档和 `../dist/index.d.ts` 引用的声明。以安装版本为准，核实 v-model、字段映射、插槽、事件名称和清空值。不要照搬其他库的参数、导入 src 私有文件或虚构尚未实现的组件。
4. 当前版本缺少所需能力时，先检查项目封装，再使用可访问的原生结构组合现有组件。需要新增依赖时遵循项目的依赖管理约定。

## 典型任务

- 编辑记录时用 SgoForm 和 SgoFormItem 管理校验。记录编号用 SgoInput 保留前导零，数量用 SgoInputNumber。错误放在对应字段下，提交期间阻止重复请求。
- 选择组织时，按部门节点选用 SgoTreeSelect，逐级确定路径用 SgoCascader，常驻的权限面板用 SgoTree。对接接口前核对值是节点 ID、路径还是数组。
- 预约固定时段用 SgoSelect 的 options 和 disabled。指定日期和秒用 SgoDateTimePicker。接口的时区换算在数据边界完成。
- 删除记录前等待 `await box.confirm(...)`，返回 false 就停止。请求成功后用 Message 反馈一次。后台导出完成用 Notification。避免对同一结果同时发出多种提示。
- 从列表查看详情用 Drawer，独立表单用 Dialog，单项重命名用 MessageBox.prompt。单个选择值可传 renderField。区分取消返回的 null 与有效空字符串。
- 搜索结果需要跳页用 Pagination，持续请求下一页用 InfiniteScroll，已加载大量数据时用 VirtualScroll。搜索条件变化后重置列表并防止旧请求覆盖新结果。

## 组件速查

### 布局与操作

| 公开入口 | 适用场景与约束 |
| --- | --- |
| SgoConfigProvider | 为子树提供主题、语言与控件尺寸，局部配置优先。 |
| SgoRow | 组织栅格行并控制列间距，配合 SgoCol 使用。 |
| SgoCol | 在 SgoRow 内配置列宽、偏移和响应式布局。 |
| SgoCollapse | [逐项展开详情](collapse.md)，同一时间只读一项时使用 accordion。 |
| SgoCard | 将同一对象的内容组成卡片，标题可省略。 |
| SgoDivider | 分隔同一页面中的内容或操作区域。 |
| SgoButton | type 选常用预设，显式覆盖需同时传 color 和 variant。color 仅支持预设色，危险操作用 danger，html-type="submit" 提交表单。工具栏使用 variant="text"，行内操作使用 variant="link"，强调导航用 Button 的 href，正文导航使用 SgoLink。 |
| SgoLink | 有明确 href 的导航或下载，保留原生链接行为。 |
| SgoText | 正文、强调、辅助说明和单行或多行省略。 |
| SgoBreadcrumb | 展示当前位置，最后一项标记为当前页。 |
| SgoDescriptions | 展示一条记录的字段，窄容器内自动改成单列。 |
| SgoMenu | 在模块之间切换。方向键跳过禁用项，Esc 返回父级。 |
| SgoSpace | 设置同一行或列中元素的间距、对齐和换行。 |
| SgoSpaceCompact | 将相邻的输入、选择和命令控件拼接为紧凑组合。 |
| SgoDropdown | 执行一组操作命令，支持分组、禁用和危险操作；状态选择用 SgoSegmented 或 SgoSelect。 |
| SgoTooltip | 为触发元素补充短说明，图标按钮仍需可访问名称。 |
| SgoIcon | 图标按需导入。动态名称使用 ConfigProvider 的 icons 字典，未注册时提供 fallback。独立图形传 label。 |

### 表单与选择

大文件用 [SgoUpload](upload.md) 配合 useChunkUpload 创建分片请求。

| 公开入口 | 适用场景与约束 |
| --- | --- |
| SgoForm | 管理字段模型、校验和重置，与 SgoFormItem 配套。 |
| SgoFormItem | 关联字段标签、校验规则和控件下方的错误信息。 |
| SgoInput | 输入文本、手机号和保留前导零的编号。数值步进用 SgoInputNumber。 |
| SgoInputNumber | 输入可计算的数量，支持步长和上下限。 |
| SgoCheckbox | 表达独立勾选状态，如同意条款。 |
| SgoCheckboxGroup | 多选少量可见选项，绑定选中值数组。 |
| SgoRadio | 表示单个互斥选项，多项共享值时配合 SgoRadioGroup。 |
| SgoRadioGroup | 在少量可见选项中选择一个值。等宽周期筛选可用 variant="button" 配合 block、button-style="solid"。 |
| SgoSwitch | 切换即时生效的二元设置，异步失败时恢复原值。 |
| SgoSelect | 从平铺或分组选项中单选、多选或搜索。 |
| SgoTreeSelect | 在下拉树中选取节点，明确父节点是否可选。 |
| SgoCascader | 逐级选择有路径关系的数据，例如省市区。 |
| SgoRate | 选择或展示评分，适合满意度评价。 |
| SgoSlider | 在给定范围内拖动选择数值，精确录入可配合 SgoInputNumber。 |
| SgoDatePicker | 选择本地日期绑定 YYYY-MM-DD，周报用 type="week" 绑定 ISO 周 YYYY-Www，清空为 null。 |
| SgoDateTimePicker | 选择本地日期时间，默认包含秒，不自动转换时区。 |
| SgoTimePicker | 选择时分秒，默认绑定 HH:mm:ss，清空为 null。 |

### 导航与视图

| 公开入口 | 适用场景与约束 |
| --- | --- |
| SgoTabs | 在同级内容面板之间切换，流程进度用 SgoSteps。 |
| SgoSegmented | 切换少量互斥模式，例如日、周、月视图。 |
| SgoSteps | 展示有序流程的当前进度，步骤由业务状态推进。 |
| SgoAnchor | 按章节定位长页面，链接目标需有稳定且唯一的 id。 |
| SgoAffix | 在滚动时固定工具栏，回到原位置后恢复文档流。 |
| SgoBackTop | 返回当前滚动容器顶部，嵌套滚动时指定实际容器。 |
| SgoPagination | 按页浏览结果集，筛选条件变化时由调用方重置页码。 |

### 数据与滚动

| 公开入口 | 适用场景与约束 |
| --- | --- |
| SgoTree | 常驻展示和操作层级节点，表单下拉选择用 SgoTreeSelect。 |
| SgoTag | 标识对象状态或已选条件，颜色应配合文字。 |
| SgoStatistic | 展示指标数值、单位与格式，单纯数字过渡用 SgoCountUp。 |
| SgoCountUp | 为数值变化添加过渡动画，完整指标展示用 SgoStatistic。 |
| SgoTimeline | 事件记录、审核历史与里程碑。接口数据用 items，复杂内容用插槽，短日程可横向展示。任务当前步骤用 Steps。 |
| SgoTimelineItem | 表示时间线中的一个事件，配合 SgoTimeline 使用。 |
| SgoEmpty | 说明查询成功但没有数据的状态，加载失败需提供错误反馈。 |
| SgoProgress | 只读展示任务完成比例，用户调整数值用 SgoSlider。 |
| SgoScrollbar | 普通内容使用原生滚动与定位，约束高度后可选边缘提示。长列表按需选用虚拟滚动或无限加载。 |
| SgoInfiniteScroll | 接近列表边界时请求下一批数据，调用方维护加载和结束状态。 |
| SgoVirtualScroll | 仅渲染可见窗口附近的条目，适合已加载的大列表。 |
| SgoMarquee | 按方向和速度自动滚动内容，重要信息应有静态阅读途径。 |
| SgoMasonry | [瀑布流](masonry.md)，容器内排布不等高内容。 |
| SgoBorderBeam | [边框流光](border-beam.md)，强调当前任务。 |
| SgoQRCode | [二维码](qr-code.md)，本地生成可扫码的文本和链接。 |
| SgoWatermark | 为内容叠加可见水印，访问权限仍由业务系统控制。 |

### 提示与弹层

| 公开入口 | 适用场景与约束 |
| --- | --- |
| SgoMessage | 顶部展示操作结果，默认三秒消失，可选关闭图标。 |
| SgoNotification | 角落展示带可选标题的后台事件，默认五秒消失，支持手动关闭。 |
| SgoMessageBox | 通过 Promise 请求阅读确认、二次确认或单项输入。 |
| SgoLoading | 行内状态、局部指令遮罩或全屏服务遮罩。服务句柄在 finally 中关闭。 |
| SgoDialog | 在当前任务上方显示自定义内容或表单，简单确认用 SgoMessageBox。 |
| SgoDrawer | 从屏幕边缘展开详情或编辑区，保留列表上下文。 |

## 交付检查

- 组件内在 setup 调用 useMessage、useNotification、useMessageBox、useDialog、useDrawer 或 useLoading 获取局部服务。组件外使用对应 Sgo 前缀的函数或服务。异步流程在 finally 中释放加载状态，区分取消与异常。
- 继承主题、语言与尺寸。图标按钮提供可访问名称和短提示，键盘焦点可见。检查深浅主题、窄屏、长文本、禁用、空值、失败、重试和 Esc 关闭后的焦点。
- 按项目脚本检查类型、测试和构建，实际操作关键路径。交付说明中列出未覆盖的情况。

## 常用文档

[表单](form.md) · [选择器](select.md) · [树形数据](tree.md) · [基础控件](controls.md) · [滚动](scroll.md) · [函数式调用](services.md) · [反馈选型](feedback.md) · [迁移](migration.md)
## 在业务项目中启用

安装依赖不会自动启用这些约定。可运行 `pnpm exec sgo skills install codex` 安装项目级 Skills。使用支持 AGENTS.md 的工具时，将下面一段合并到业务仓库根目录的 AGENTS.md 中，保留已有规则。

> 开发 Vue 界面前，读取当前安装版本的 `node_modules/sgo-ui/docs/agent-guide.md`。结合业务需求选择组件，按同目录的 API 文档和包内类型核对参数、事件与返回值。工作区依赖可从实际包目录读取该文件。

临时查看附件时在 setup 调用 useImagePreview()。需要受控索引、切换事件或与相册双向联动时使用 SgoImagePreview。

需要截取图像时用 SgoImageCropper。导出成功后将 Blob 交给业务上传流程，头像使用 round。工具函数见 utilities.md，文件大小展示用 formatFileSize，校验用原始字节数。


- [SgoLayout](layout.md) 用于组织页头、侧栏、正文与页脚。局部字段排列用 Row 和 Col。

- [SgoAvatar](avatar.md) 用于标识用户和团队，支持文字和图片。商品大图请使用 Image。

- [SgoBadge](badge.md) 用于提示未读数量或更新状态。分类说明请使用 Tag。

- [SgoSkeleton](skeleton.md) 用于首屏等待时预留内容位置。刷新已挂载内容时使用 Loading。

- [SgoAlert](alert.md) 用于在当前区域持续展示提示，短暂操作反馈用 Message。

- [SgoResult](result.md) 用于展示完整任务的处理结果，局部异常用 Alert。

- [SgoPopover](popover.md) 用于点击查看可交互的补充内容，短文本说明用 Tooltip。

- [SgoPopconfirm](popconfirm.md) 用于确认可恢复的局部操作，高风险操作用 Dialog。


### 原生 React 反馈组件

在已接入 sgo-ui-react 的项目中，短时操作结果选 SgoMessage，带标题的提醒选 SgoNotification，必须等待用户确认时选 SgoMessageBox。使用 open 和 onOpenChange 控制显示，避免混用 Vue 服务入口。

# SGO UI 发布接口清单

由 pnpm build 后运行 node scripts/api-inventory.mjs 生成。共 74 个组件。事件列包含监听属性，实例列排除 Vue 内置成员与 Props。签名以发布声明为准。

| 组件 | 属性 | 事件与回调 | 插槽 | 实例方法与属性 |
|---|---|---|---|---|
| SgoAffix | `disabled`、`offset`、`offsetBottom`、`offsetTop`、`position`、`zIndex` | `change` | `default` | `fixed`、`update` |
| SgoAlert | `closable`、`title`、`type` | `close` | `default` | 无 |
| SgoAnchor | `horizontal`、`label`、`links`、`offset`、`size`、`smooth`、`target`、`updateHash` | `change`、`click` | `default` | `active`、`refresh`、`scrollTo` |
| SgoAutocomplete | `allowClear`、`debounce`、`defaultValue`、`disabled`、`fetchSuggestions`、`highlightFirstItem`、`minLength`、`modelValue`、`options`、`readonly`、`size`、`status`、`triggerOnFocus`、`valueKey`、`variant`、`width` | `error`、`select`、`update:modelValue`、`visible-change` | `default`、`empty`、`error`、`prefix`、`suffix` | `close`、`focus`、`refresh` |
| SgoAvatar | `alt`、`shape`、`size`、`src` | `error` | `default` | 无 |
| SgoBackTop | `bottom`、`duration`、`label`、`position`、`right`、`size`、`smooth`、`target`、`visibilityHeight` | `change`、`click` | `default` | `scrollToTop`、`visible` |
| SgoBadge | `count`、`dot`、`label`、`max`、`showZero` | 无 | `default` | 无 |
| SgoBorderBeam | `color`、`duration`、`length`、`paused`、`reverse`、`startAngle`、`thickness` | 无 | `default` | 无 |
| SgoBreadcrumb | `expanded`、`items`、`maxItems`、`separator`、`toggleLabels` | `navigate`、`update:expanded` | `item`、`separator`、`toggle` | 无 |
| SgoButton | `autoInsertSpace`、`block`、`color`、`danger`、`disabled`、`ghost`、`href`、`htmlType`、`icon`、`iconPlacement`、`loading`、`shape`、`size`、`target`、`type`、`variant` | `click` | `default`、`icon`、`loadingIcon` | `blur`、`element`、`focus` |
| SgoCard | `bodyPadding`、`bordered`、`description`、`divided`、`hoverable`、`loading`、`loadingText`、`padding`、`radius`、`shadow`、`size`、`title`、`variant`、`width` | 无 | `actions`、`cover`、`default`、`description`、`extra`、`footer`、`header`、`loading`、`loadingIcon` | 无 |
| SgoCascader | `allowClear`、`autoComplete`、`checkStrictly`、`clearable`、`collapseTags`、`collapseTagsTooltip`、`defaultOpen`、`defaultValue`、`disabled`、`expandTrigger`、`fieldNames`、`filterMethod`、`load`、`loading`、`maxLength`、`maxTagCount`、`maxTagTextLength`、`modelValue`、`multiple`、`open`、`options`、`placeholder`、`placement`、`popupMatchSelectWidth`、`searchable`、`separator`、`showSearch`、`showSelectAll`、`size`、`status`、`variant` | `change`、`expand-change`、`load-error`、`open-change`、`update:modelValue`、`update:open` | `collapse`、`empty`、`footer`、`header`、`label`、`loadingIcon`、`option`、`panel`、`search`、`suffix`、`tag` | `clear`、`close`、`focus` |
| SgoCheckbox | `defaultChecked`、`disabled`、`falseValue`、`indeterminate`、`modelValue`、`name`、`required`、`size`、`skipGroup`、`trueValue`、`value`、`variant` | `change`、`update:modelValue` | `default` | 无 |
| SgoCheckboxGroup | `defaultValue`、`disabled`、`fieldNames`、`gap`、`max`、`min`、`modelValue`、`name`、`options`、`showSelectAll`、`size`、`variant`、`vertical` | `change`、`update:modelValue` | `default`、`option` | 无 |
| SgoCol | `flex`、`lg`、`md`、`offset`、`order`、`sm`、`span`、`tag`、`xl`、`xs`、`xxl` | 无 | `default` | 无 |
| SgoCollapse | `accordion`、`bordered`、`collapsible`、`defaultActiveKey`、`destroyOnHidden`、`disabled`、`expandIconPlacement`、`ghost`、`items`、`modelValue`、`size` | `change`、`update:modelValue` | `content`、`expandIcon`、`title` | 无 |
| SgoConfigProvider | `button`、`colors`、`compact`、`disabled`、`fontFamily`、`icons`、`loading`、`locale`、`primary`、`radius`、`size`、`theme`、`tokens`、`variant` | 无 | `default` | 无 |
| SgoCountUp | `autoplay`、`decimalSeparator`、`delay`、`duration`、`easing`、`groupSeparator`、`locale`、`mode`、`paused`、`precision`、`prefix`、`size`、`startValue`、`suffix`、`useGrouping`、`value` | `finish`、`start`、`update:paused` | `prefix`、`suffix` | `finish`、`pause`、`play`、`reset`、`restart` |
| SgoDatePicker | `allowClear`、`clearable`、`defaultDate`、`defaultOpen`、`disabled`、`disabledDate`、`firstDayOfWeek`、`format`、`limit`、`max`、`min`、`mode`、`modelValue`、`open`、`placeholder`、`placement`、`rangeSeparator`、`readonly`、`required`、`shortcuts`、`showNow`、`size`、`status`、`type`、`variant`、`width` | `change`、`clear`、`update:modelValue`、`update:open`、`visible-change` | `cell` | `blur`、`clear`、`close`、`focus` |
| SgoDateTimePicker | `allowClear`、`clearable`、`defaultOpen`、`disabled`、`disabledDate`、`disabledHours`、`disabledMinutes`、`disabledSeconds`、`firstDayOfWeek`、`format`、`max`、`min`、`minuteStep`、`mode`、`modelValue`、`open`、`placeholder`、`placement`、`readonly`、`required`、`secondStep`、`showNow`、`showSeconds`、`size`、`status`、`variant`、`width` | `change`、`clear`、`update:modelValue`、`update:open`、`visible-change` | `shortcuts` | `blur`、`clear`、`close`、`focus` |
| SgoDescriptions | `bordered`、`colon`、`column`、`items`、`layout`、`size`、`title` | 无 | `content`、`extra`、`label`、`title` | 无 |
| SgoDialog | `beforeClose`、`cancelText`、`closable`、`closeOnClickModal`、`closeOnEscape`、`confirmText`、`destroyOnClose`、`destroyOnHidden`、`footer`、`forceRender`、`height`、`keyboard`、`label`、`loading`、`lockScroll`、`mask`、`modelValue`、`open`、`size`、`title`、`width` | `cancel`、`close`、`close-error`、`confirm`、`open`、`update:modelValue`、`update:open` | `default`、`footer`、`header` | `close` |
| SgoDivider | `align`、`color`、`dashed`、`direction`、`length`、`lineStyle`、`orientation`、`plain`、`size`、`thickness`、`titlePlacement`、`variant`、`vertical` | 无 | `default` | 无 |
| SgoDrawer | `beforeClose`、`cancelText`、`closable`、`closeOnClickModal`、`closeOnEscape`、`confirmText`、`destroyOnClose`、`destroyOnHidden`、`footer`、`forceRender`、`height`、`keyboard`、`label`、`loading`、`lockScroll`、`mask`、`modelValue`、`open`、`placement`、`size`、`title`、`width` | `cancel`、`close`、`close-error`、`confirm`、`open`、`update:modelValue`、`update:open` | `default`、`footer`、`header` | `close` |
| SgoDropdown | `autoAdjustOverflow`、`bordered`、`disabled`、`hideOnClick`、`items`、`label`、`mouseEnterDelay`、`mouseLeaveDelay`、`open`、`panelBordered`、`placement`、`size`、`trigger`、`visible`、`width` | `open-change`、`select`、`update:open`、`update:visible`、`visible-change` | `default`、`item` | `close` |
| SgoEmpty | `description`、`direction`、`image`、`imageAlt`、`imageSize`、`size`、`title` | `image-error` | `default`、`description`、`image`、`title` | 无 |
| SgoForm | `colon`、`disabled`、`focusOnError`、`initialValues`、`inline`、`labelAlign`、`labelPosition`、`labelWidth`、`layout`、`model`、`requiredMark`、`requiredPosition`、`rules`、`scrollToError`、`scrollToFirstError`、`showMessage`、`size`、`statusIcon`、`validateOnRuleChange`、`validateTrigger`、`variant` | `invalid`、`reset`、`submit` | `actions`、`default` | `clearValidate`、`focusField`、`getFieldState`、`resetFields`、`scrollToField`、`submit`、`validate`、`validating` |
| SgoFormItem | `colon`、`dependencies`、`disabled`、`error`、`for`、`group`、`help`、`hidden`、`label`、`labelPosition`、`labelWidth`、`prop`、`required`、`requiredPosition`、`rules`、`showMessage`、`size`、`statusIcon`、`validateTrigger` | 无 | `default`、`error`、`help`、`label` | `clearValidate`、`focus`、`resetField`、`status`、`validate` |
| SgoIcon | `color`、`flip`、`icon`、`label`、`name`、`rotate`、`size`、`spin`、`status`、`strokeWidth`、`symbol` | 无 | `default`、`fallback` | 无 |
| SgoImage | `alt`、`fallback`、`fit`、`height`、`initialIndex`、`lazy`、`position`、`preview`、`previewList`、`radius`、`src`、`width` | `close`、`error`、`load`、`open`、`switch` | `error`、`placeholder` | `close`、`open`、`retry` |
| SgoImageCropper | `aspectRatio`、`disabled`、`height`、`mimeType`、`outputWidth`、`quality`、`round`、`size`、`src`、`toolbar`、`wheel` | `change`、`crop`、`error`、`ready` | `toolbar` | `crop`、`flip`、`redo`、`reset`、`rotate`、`undo`、`zoom` |
| SgoImagePreview | `alt`、`images`、`index`、`loop`、`modelValue` | `close`、`open`、`switch`、`update:index`、`update:modelValue` | `caption` | `close`、`open`、`reset` |
| SgoInfiniteScroll | `disabled`、`distance`、`empty`、`error`、`finished`、`height`、`immediate`、`loading` | `load` | `default`、`empty`、`error`、`finished`、`loading`、`loadingIcon` | `check`、`reset`、`retry` |
| SgoInput | `allowClear`、`allowExceed`、`autoComplete`、`autosize`、`clearLabel`、`clearTrigger`、`clearable`、`countCharacters`、`disabled`、`error`、`formatter`、`htmlSize`、`maxlength`、`modelModifiers`、`modelValue`、`parser`、`prefix`、`radius`、`readonly`、`required`、`resize`、`rows`、`showCount`、`showPassword`、`showWordLimit`、`size`、`status`、`suffix`、`type`、`variant`、`width`、`wordLimitPosition` | `blur`、`change`、`clear`、`focus`、`input`、`password-visible-change`、`update:modelValue` | `append`、`clear-icon`、`count`、`password-icon`、`prefix`、`prepend`、`suffix` | `blur`、`clear`、`focus`、`input`、`isComposing`、`isFocused`、`resizeTextarea`、`select`、`setSelectionRange` |
| SgoInputNumber | `allowClear`、`changeOnWheel`、`controls`、`controlsPosition`、`defaultValue`、`disabled`、`keyboard`、`max`、`min`、`modelValue`、`precision`、`prefix`、`radius`、`readonly`、`required`、`size`、`status`、`step`、`suffix`、`variant`、`width` | `change`、`update:modelValue` | `prefix`、`suffix` | `blur`、`focus`、`input` |
| SgoLayout | `asideWidth`、`breakpoint`、`collapsed`、`collapsedWidth`、`gap`、`placement` | `breakpoint`、`update:collapsed` | `aside`、`default`、`footer`、`header` | 无 |
| SgoLink | `color`、`disabled`、`href`、`rel`、`size`、`target`、`type`、`underline` | `click` | `default`、`prefix`、`suffix` | `blur`、`element`、`focus` |
| SgoLoading | `delay`、`direction`、`indicator`、`loading`、`showText`、`size`、`text` | 无 | `default`、`loadingIcon` | 无 |
| SgoMarquee | `controls`、`delay`、`direction`、`gap`、`height`、`loop`、`mode`、`onlyOverflow`、`pauseOnHover`、`paused`、`size`、`speed`、`width` | `cycle`、`finish`、`start`、`update:paused` | `default` | `measure`、`pause`、`play`、`restart` |
| SgoMasonry | `columns`、`gap`、`items`、`minColumnWidth`、`order`、`rowGap` | `layout` | `default`、`empty` | `relayout` |
| SgoMenu | `disabled`、`inlineCollapsed`、`inlineIndent`、`items`、`mode`、`multiple`、`openKeys`、`selectable`、`selectedKeys`、`subMenuCloseDelay`、`subMenuOpenDelay`、`triggerSubMenuAction` | `deselect`、`open-change`、`select`、`update:openKeys`、`update:selectedKeys` | `item` | 无 |
| SgoPagination | `disabled`、`hideOnSinglePage`、`modelValue`、`pageSize`、`pageSizeOptions`、`pageSizes`、`pagerCount`、`showJumper`、`showLessItems`、`showQuickJumper`、`showSizeChanger`、`showTotal`、`simple`、`size`、`total` | `change`、`sizeChange`、`update:modelValue`、`update:pageSize` | `next`、`prev`、`total` | 无 |
| SgoPopconfirm | `cancelText`、`confirmText`、`disabled`、`label`、`title` | `cancel`、`confirm` | `default` | 无 |
| SgoPopover | `disabled`、`label`、`open`、`placement`、`title` | `update:open` | `default`、`heading` | 无 |
| SgoProgress | `color`、`format`、`gapDegree`、`gapPlacement`、`indeterminate`、`percent`、`percentage`、`railColor`、`rounding`、`showInfo`、`showText`、`showTooltip`、`size`、`status`、`steps`、`striped`、`strokeColor`、`strokeLinecap`、`strokeWidth`、`trackColor`、`type`、`width` | 无 | `default` | 无 |
| SgoQRCode | `bgColor`、`bordered`、`color`、`errorLevel`、`icon`、`iconSize`、`label`、`level`、`size`、`status`、`text`、`value`、`width` | `refresh` | `fallback`、`status`、`text` | 无 |
| SgoRadio | `defaultChecked`、`disabled`、`modelValue`、`name`、`required`、`size`、`value`、`variant` | `change`、`update:modelValue` | `default` | 无 |
| SgoRadioGroup | `block`、`buttonStyle`、`defaultValue`、`disabled`、`fieldNames`、`gap`、`modelValue`、`name`、`optionType`、`options`、`orientation`、`required`、`size`、`variant`、`vertical` | `change`、`update:modelValue` | `default`、`option` | 无 |
| SgoRate | `clearable`、`color`、`disabled`、`format`、`half`、`icon`、`max`、`modelValue`、`readonly`、`showScore`、`size`、`tooltips`、`voidColor` | `change`、`update:modelValue` | `default` | 无 |
| SgoResult | `title`、`type` | 无 | `actions`、`default` | 无 |
| SgoRow | `align`、`gutter`、`justify`、`tag`、`wrap` | 无 | `default` | 无 |
| SgoScrollbar | `axis`、`contain`、`height`、`label`、`maxHeight`、`shadow`、`stable`、`thickness`、`width` | `reach`、`scroll`、`scroll-end` | `default` | `scrollBy`、`scrollTo`、`setScrollLeft`、`setScrollTop`、`update`、`viewport` |
| SgoSegmented | `block`、`defaultValue`、`disabled`、`fieldNames`、`modelValue`、`name`、`options`、`orientation`、`shape`、`size`、`vertical` | `change`、`update:modelValue` | `default`、`option` | 无 |
| SgoSelect | `allowClear`、`autoComplete`、`clearable`、`collapseTags`、`collapseTagsTooltip`、`defaultOpen`、`defaultValue`、`disabled`、`disabledKeys`、`emptyText`、`fieldNames`、`filterMethod`、`hasMore`、`loadError`、`loadMoreError`、`loading`、`maxCount`、`maxLength`、`maxListboxHeight`、`maxTagCount`、`maxTagTextLength`、`modelValue`、`multiple`、`multipleLimit`、`name`、`open`、`options`、`placeholder`、`placement`、`popupMatchSelectWidth`、`radius`、`remote`、`required`、`searchPlaceholder`、`searchable`、`selectedOptions`、`showOverflowTooltip`、`showSearch`、`showSelectAll`、`size`、`status`、`variant`、`virtualItemHeight`、`width` | `change`、`clear`、`load-more`、`open-change`、`remove-tag`、`retry`、`search`、`update:modelValue`、`update:open`、`visible-change` | `collapse`、`empty`、`footer`、`header`、`label`、`loading`、`loadingIcon`、`option`、`panel`、`prefix`、`search`、`suffix`、`tag` | `blur`、`clear`、`close`、`focus` |
| SgoSkeleton | `active`、`avatar`、`delay`、`loading`、`rows`、`title` | 无 | `default` | 无 |
| SgoSlider | `defaultValue`、`disabled`、`dots`、`format`、`height`、`included`、`keyboard`、`marks`、`max`、`min`、`modelValue`、`range`、`reverse`、`showInput`、`showStops`、`showTooltip`、`showValue`、`size`、`step`、`vertical`、`width` | `change`、`input`、`update:modelValue` | `default` | 无 |
| SgoSpace | `align`、`block`、`orientation`、`separator`、`size`、`vertical`、`wrap` | 无 | 无 | 无 |
| SgoSpaceCompact | `block`、`color`、`disabled`、`orientation`、`size`、`variant`、`vertical` | 无 | `default` | 无 |
| SgoStatistic | `animated`、`change`、`color`、`decimalSeparator`、`duration`、`formatter`、`groupSeparator`、`loading`、`locale`、`placeholder`、`precision`、`prefix`、`size`、`suffix`、`title`、`trend`、`useGrouping`、`value` | 无 | `footer`、`loadingIcon`、`prefix`、`suffix`、`title`、`value` | 无 |
| SgoSteps | `alignCenter`、`current`、`direction`、`dot`、`initial`、`items`、`label`、`modelValue`、`orientation`、`simple`、`size`、`status`、`variant` | 无 | `description`、`icon`、`title` | 无 |
| SgoSwitch | `checkedChildren`、`defaultChecked`、`disabled`、`loading`、`modelValue`、`required`、`size`、`unCheckedChildren` | `change`、`update:modelValue` | `checkedChildren`、`default`、`loadingIcon`、`unCheckedChildren` | 无 |
| SgoTable | `bordered`、`caption`、`childrenKey`、`columnOrder`、`columnWidths`、`columns`、`currentKey`、`data`、`expandedKeys`、`filters`、`highlightCurrentRow`、`loadChildren`、`loading`、`maxHeight`、`minWidth`、`page`、`pageSize`、`pagination`、`remote`、`reorderable`、`rowClass`、`rowHeight`、`rowHoverable`、`rowKey`、`selectable`、`selectedKeys`、`selection`、`showHeader`、`showIndex`、`showSorterTooltip`、`size`、`sort`、`sortDirections`、`spanMethod`、`stripe`、`total`、`treeKeys`、`virtual` | `cell-click`、`load-error`、`row-click`、`row-dblclick`、`update:columnOrder`、`update:columnWidths`、`update:currentKey`、`update:expandedKeys`、`update:filters`、`update:page`、`update:pageSize`、`update:selectedKeys`、`update:sort`、`update:treeKeys` | `cell-*`、`empty`、`expand`、`filter-*`、`header-*`、`loading`、`loadingIcon`、`summary` | `clearSelection`、`reset` |
| SgoTabs | `beforeChange`、`bordered`、`centered`、`closable`、`destroyOnHidden`、`destroyOnHide`、`disabled`、`items`、`label`、`lazy`、`modelValue`、`position`、`size`、`stretch`、`tabPlacement`、`variant` | `change`、`change-error`、`remove`、`update:modelValue` | `default`、`extra`、`label`、`left`、`right` | 无 |
| SgoTag | `bordered`、`checkable`、`checked`、`closable`、`closeLabel`、`color`、`disabled`、`href`、`maxWidth`、`round`、`size`、`status`、`target`、`textColor`、`variant` | `change`、`close`、`update:checked` | `close-icon`、`default`、`icon` | 无 |
| SgoText | `color`、`expandable`、`expanded`、`lineClamp`、`size`、`tag`、`truncated`、`type`、`width` | `update:expanded` | `default` | 无 |
| SgoTimeline | `direction`、`gap`、`items`、`lineStyle`、`mode`、`orientation`、`pending`、`reverse`、`size`、`timePosition`、`titleSpan`、`variant` | 无 | `default`、`dot`、`empty`、`pending`、`time`、`title` | 无 |
| SgoTimelineItem | `color`、`content`、`datetime`、`hollow`、`icon`、`id`、`lineColor`、`lineStyle`、`loading`、`placement`、`side`、`status`、`time`、`title` | 无 | `default`、`dot`、`time`、`title` | 无 |
| SgoTimePicker | `allowClear`、`clearable`、`defaultOpen`、`defaultTime`、`disabled`、`disabledHours`、`disabledMinutes`、`disabledSeconds`、`max`、`min`、`minuteStep`、`mode`、`modelValue`、`open`、`placeholder`、`placement`、`readonly`、`required`、`secondStep`、`showNow`、`showSeconds`、`size`、`status`、`variant`、`width` | `change`、`clear`、`update:modelValue`、`update:open`、`visible-change` | 无 | `blur`、`clear`、`close`、`focus` |
| SgoTooltip | `arrow`、`autoAdjustOverflow`、`color`、`content`、`defaultOpen`、`disabled`、`effect`、`hideDelay`、`maxWidth`、`mouseEnterDelay`、`mouseLeaveDelay`、`offset`、`open`、`overflowOnly`、`placement`、`showDelay`、`title`、`trigger`、`visible`、`zIndex` | `open-change`、`update:open`、`update:visible`、`visible-change` | `content`、`default`、`title` | `hide`、`show` |
| SgoTree | `accordion`、`actionsTrigger`、`autoExpandParent`、`checkStrictly`、`checkable`、`checkedKeys`、`defaultCheckedKeys`、`defaultExpandAll`、`defaultExpandParent`、`defaultExpandedKeys`、`defaultSelectedKeys`、`disabled`、`draggable`、`expandAll`、`expandedKeys`、`fieldNames`、`filterMethod`、`height`、`indent`、`itemHeight`、`load`、`modelValue`、`multiple`、`options`、`query`、`selectable`、`showIcon`、`showLine`、`size`、`virtual`、`width` | `change`、`check`、`drop`、`expand`、`load-error`、`update:checkedKeys`、`update:expandedKeys`、`update:modelValue`、`update:options` | `actions`、`default`、`empty`、`icon` | `collapseAll`、`focusNode`、`getCheckedKeys`、`getHalfCheckedKeys` |
| SgoTreeSelect | `allowClear`、`autoComplete`、`checkStrictly`、`checkable`、`clearable`、`collapseTags`、`collapseTagsTooltip`、`defaultOpen`、`defaultValue`、`disabled`、`disabledKeys`、`expandAll`、`expandedKeys`、`fieldNames`、`filterMethod`、`leafOnly`、`load`、`loading`、`maxLength`、`maxTagCount`、`maxTagTextLength`、`modelValue`、`multiple`、`open`、`options`、`placeholder`、`placement`、`popupMatchSelectWidth`、`searchable`、`separator`、`showPath`、`showSearch`、`showSelectAll`、`size`、`status`、`variant` | `change`、`load-error`、`open-change`、`update:expandedKeys`、`update:modelValue`、`update:open` | `collapse`、`empty`、`footer`、`header`、`label`、`loadingIcon`、`option`、`panel`、`search`、`suffix`、`tag` | `clear`、`close`、`collapseAll`、`focus` |
| SgoUpload | `accept`、`action`、`autoUpload`、`beforeUpload`、`concurrency`、`data`、`defaultFileList`、`directory`、`disabled`、`drag`、`headers`、`limit`、`listType`、`maxSize`、`method`、`modelValue`、`multiple`、`name`、`request`、`showList`、`size`、`withCredentials` | `error`、`progress`、`reject`、`remove`、`success`、`update:modelValue` | `actions`、`file`、`tip`、`trigger` | `abort`、`choose`、`clear`、`submit` |
| SgoVirtualScroll | `height`、`horizontal`、`itemHeight`、`itemKey`、`items`、`loading`、`overscan` | `range-change`、`visible-change` | `default`、`empty`、`loading`、`loadingIcon` | `scrollTo`、`scrollToIndex` |
| SgoWatermark | `color`、`content`、`fontSize`、`gap`、`height`、`image`、`offset`、`opacity`、`rotate`、`size`、`width`、`zIndex` | `error` | `default` | `refresh` |

## 服务、指令与其他运行时入口

`SgoMessage`、`SgoMessageBox`、`SgoNotification`、`convertFileSize`、`copyText`、`default`、`downloadBlob`、`editTree`、`enUS`、`formatDate`、`formatDuration`、`formatFileSize`、`formatNumber`、`formatRelativeTime`、`getByteSize`、`getFileExtension`、`loadingService`、`mapTree`、`useChunkUpload`、`useDialog`、`useDrawer`、`useImagePreview`、`useLoading`、`useLocale`、`useMessage`、`useMessageBox`、`useNotification`、`vLoading`、`zhCN`

## 入口公开类型

`AnchorLink`、`BranchLoader`、`BranchSource`、`CheckboxOption`、`ChoiceFields`、`ChoiceGroupProps`、`ChunkContext`、`ChunkUploadOptions`、`CollapseItem`、`CustomPromptOptions`、`DialogOptions`、`DrawerOptions`、`DropdownItem`、`FeedbackHandle`、`FeedbackOptions`、`FeedbackReason`、`FeedbackService`、`FeedbackType`、`FileSizeOptions`、`FileSizeUnit`、`FormModel`、`FormRule`、`FormRules`、`GridBreakpoint`、`GridColumn`、`GridGap`、`Loading`、`LoadingConfig`、`LoadingHandle`、`LoadingIndicator`、`LoadingOptions`、`MessageBoxMode`、`MessageBoxOptions`、`MessageOptions`、`Notice`、`NotificationOptions`、`OverlayHandle`、`OverlayReason`、`PromptField`、`PromptOptions`、`PromptValidator`、`RadioOption`、`RadioValue`、`ScrollTarget`、`ScrollbarEdge`、`ScrollbarPosition`、`SelectOption`、`SelectSource`、`SelectValue`、`SgoAffixInstance`、`SgoAffixProps`、`SgoAnchorInstance`、`SgoAnchorProps`、`SgoAutocompleteInstance`、`SgoAutocompleteProps`、`SgoBackTopInstance`、`SgoBackTopProps`、`SgoBorderBeamInstance`、`SgoBorderBeamProps`、`SgoBreadcrumbInstance`、`SgoBreadcrumbProps`、`SgoButtonColor`、`SgoButtonInstance`、`SgoButtonLoading`、`SgoButtonProps`、`SgoButtonShape`、`SgoButtonType`、`SgoButtonVariant`、`SgoCardInstance`、`SgoCardProps`、`SgoCascaderInstance`、`SgoCascaderProps`、`SgoCheckboxGroupInstance`、`SgoCheckboxGroupProps`、`SgoCheckboxInstance`、`SgoCheckboxProps`、`SgoCheckboxValue`、`SgoColInstance`、`SgoColProps`、`SgoCollapseInstance`、`SgoCollapseProps`、`SgoColorName`、`SgoConfig`、`SgoConfigProviderInstance`、`SgoConfigProviderProps`、`SgoCountUpInstance`、`SgoCountUpProps`、`SgoCssLength`、`SgoDatePickerInstance`、`SgoDatePickerProps`、`SgoDateTimePickerInstance`、`SgoDateTimePickerProps`、`SgoDescriptionsInstance`、`SgoDescriptionsProps`、`SgoDialogInstance`、`SgoDialogProps`、`SgoDividerInstance`、`SgoDividerProps`、`SgoDrawerInstance`、`SgoDrawerProps`、`SgoDropdownInstance`、`SgoDropdownProps`、`SgoEmptyInstance`、`SgoEmptyProps`、`SgoFieldVariant`、`SgoFormInstance`、`SgoFormItemInstance`、`SgoFormItemProps`、`SgoFormProps`、`SgoIconInstance`、`SgoIconProps`、`SgoIconRegistry`、`SgoImageCropperInstance`、`SgoImageCropperProps`、`SgoImageInstance`、`SgoImagePreviewInstance`、`SgoImagePreviewProps`、`SgoImageProps`、`SgoInfiniteScrollInstance`、`SgoInfiniteScrollProps`、`SgoInputInstance`、`SgoInputNumberInstance`、`SgoInputNumberProps`、`SgoInputProps`、`SgoInputStatus`、`SgoInputType`、`SgoInputVariant`、`SgoLinkInstance`、`SgoLinkProps`、`SgoLoadingInstance`、`SgoLoadingProps`、`SgoLocale`、`SgoMarqueeInstance`、`SgoMarqueeProps`、`SgoMasonryInstance`、`SgoMasonryProps`、`SgoMenuInstance`、`SgoMenuProps`、`SgoPaginationInstance`、`SgoPaginationProps`、`SgoPalette`、`SgoPlacement`、`SgoProgressInstance`、`SgoProgressProps`、`SgoQRCodeInstance`、`SgoQRCodeProps`、`SgoRadioGroupInstance`、`SgoRadioGroupProps`、`SgoRadioInstance`、`SgoRadioProps`、`SgoRateInstance`、`SgoRateProps`、`SgoRowInstance`、`SgoRowProps`、`SgoScrollbarInstance`、`SgoScrollbarProps`、`SgoSegmentedInstance`、`SgoSegmentedProps`、`SgoSelectInstance`、`SgoSelectProps`、`SgoSize`、`SgoSliderInstance`、`SgoSliderProps`、`SgoSpaceCompactInstance`、`SgoSpaceCompactProps`、`SgoSpaceInstance`、`SgoSpaceProps`、`SgoStatisticInstance`、`SgoStatisticProps`、`SgoStatus`、`SgoStepsInstance`、`SgoStepsProps`、`SgoSwitchInstance`、`SgoSwitchProps`、`SgoTableInstance`、`SgoTableProps`、`SgoTabsInstance`、`SgoTabsProps`、`SgoTagInstance`、`SgoTagProps`、`SgoTextInstance`、`SgoTextProps`、`SgoTextType`、`SgoTimePickerInstance`、`SgoTimePickerProps`、`SgoTimelineInstance`、`SgoTimelineItemInstance`、`SgoTimelineItemProps`、`SgoTimelineProps`、`SgoTooltipInstance`、`SgoTooltipProps`、`SgoTreeInstance`、`SgoTreeProps`、`SgoTreeSelectInstance`、`SgoTreeSelectProps`、`SgoUploadInstance`、`SgoUploadProps`、`SgoValidationStatus`、`SgoVirtualScrollInstance`、`SgoVirtualScrollProps`、`SgoWatermarkInstance`、`SgoWatermarkProps`、`StepItem`、`TabItem`、`TableColumn`、`TableRow`、`TableSort`、`TimelineEntry`、`TreeFields`、`TreeKey`、`TreeLoader`、`TreeNode`、`UploadFile`、`UploadRequest`

