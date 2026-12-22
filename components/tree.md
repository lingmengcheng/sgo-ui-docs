# SgoTree · 0.1.0-alpha.5
常驻展示和操作层级节点，表单下拉选择用 SgoTreeSelect。
## 公开接口
```json
{
  "props": {
    "fieldNames": {
      "type": "Partial<Record<\"disabled\" | \"label\" | \"value\" | \"children\" | \"isLeaf\", string>> | undefined",
      "required": false,
      "description": "将标准字段名映射到业务数据中的实际键名。"
    },
    "options": {
      "type": "readonly BranchSource[]",
      "required": true,
      "description": "选项数据源，自定义字段名通过 fieldNames 映射。"
    },
    "actionsTrigger": {
      "type": "\"hover\" | \"always\" | undefined",
      "required": false,
      "description": "操作区默认常显。hover 在悬浮或键盘聚焦时显示，触屏保持可见。"
    },
    "draggable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许调整节点顺序，需接收更新后的数据源。"
    },
    "virtual": {
      "type": "boolean | undefined",
      "required": false,
      "description": "仅挂载可见行，要求每行高度稳定。"
    },
    "itemHeight": {
      "type": "number | undefined",
      "required": false,
      "description": "单项布局尺寸，须与实际渲染尺寸一致。"
    },
    "multiple": {
      "type": "boolean | undefined",
      "required": false,
      "description": "启用多选，模型使用数组。"
    },
    "expandAll": {
      "type": "boolean | undefined",
      "required": false,
      "description": "初始展开当前已知的分支，不主动加载整棵树。"
    },
    "defaultExpandAll": {
      "type": "boolean | undefined",
      "required": false,
      "description": "初次渲染展开已有分支，异步数据请使用 expandedKeys。"
    },
    "defaultExpandedKeys": {
      "type": "readonly TreeKey[] | undefined",
      "required": false,
      "description": "初始展开键，仅在未绑定 expandedKeys 时读取。"
    },
    "defaultExpandParent": {
      "type": "boolean | undefined",
      "required": false,
      "description": "初始展开时补齐祖先路径，默认开启。"
    },
    "autoExpandParent": {
      "type": "boolean | undefined",
      "required": false,
      "description": "受控展开键改变后同步展开祖先。"
    },
    "selectable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许点击节点名称选择。关闭后仍允许展开和勾选。"
    },
    "defaultSelectedKeys": {
      "type": "readonly TreeKey[] | undefined",
      "required": false,
      "description": "未绑定选择值时使用的初始节点键，单选读取第一项。"
    },
    "defaultCheckedKeys": {
      "type": "readonly TreeKey[] | undefined",
      "required": false,
      "description": "未绑定 checkedKeys 时使用的初始勾选键。"
    },
    "query": {
      "type": "string | undefined",
      "required": false,
      "description": "本地筛选词，清空后恢复树结构。"
    },
    "filterMethod": {
      "type": "((query: string, node: TreeNode) => boolean) | undefined",
      "required": false,
      "description": "自定义筛选条件，返回 true 时保留该项。"
    },
    "checkable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许勾选，联动方式由 checkStrictly 决定。"
    },
    "checkStrictly": {
      "type": "boolean | undefined",
      "required": false,
      "description": "取消父子联动，允许独立选择父级。"
    },
    "accordion": {
      "type": "boolean | undefined",
      "required": false,
      "description": "同层只保留一个展开的分支。"
    },
    "showIcon": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示节点图标。"
    },
    "showLine": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示节点之间的层级连线。"
    },
    "load": {
      "type": "BranchLoader | undefined",
      "required": false,
      "description": "按需获取子节点。未加载的分支须设 isLeaf 为 false 且省略 children。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止操作，省略时继承上层禁用状态。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "height": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "高度。数字按 px 处理，也可指定 CSS 长度。"
    },
    "indent": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "每深入一级增加的缩进量。"
    },
    "modelValue": {
      "type": "TreeKey | TreeKey[] | null | undefined",
      "required": false,
      "description": "选中的节点键或键数组，与复选框的 checkedKeys 独立。"
    },
    "expandedKeys": {
      "type": "TreeKey[] | undefined",
      "required": false,
      "description": "展开的节点键，传入空数组收起全部节点。"
    },
    "checkedKeys": {
      "type": "TreeKey[] | undefined",
      "required": false,
      "description": "已勾选的节点键，半选节点可通过 getHalfCheckedKeys 读取。"
    }
  },
  "events": [
    "change",
    "check",
    "drop",
    "expand",
    "load-error",
    "update:checkedKeys",
    "update:expandedKeys",
    "update:modelValue",
    "update:options"
  ],
  "slots": [
    "actions",
    "default",
    "empty",
    "icon"
  ],
  "members": [
    "collapseAll",
    "focusNode",
    "getCheckedKeys",
    "getHalfCheckedKeys"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "role": "tree",
    "class": "sgo-tree",
    "bindings": {
      "aria-multiselectable": "multiple || checkable"
    },
    "children": [
      {
        "tag": "div",
        "condition": "virtual",
        "conditional": true
      },
      {
        "tag": "div",
        "role": "treeitem",
        "bindings": {
          "aria-level": "row.path.length",
          "aria-expanded": "branch(row.node) ? row.open : undefined",
          "aria-checked": "checkable ? state.mixed.has(row.node.value) ? 'mixed' : state.checked.has(row.node.value) : undefined",
          "aria-selected": "selectable ? selected.has(row.node.value) : undefined",
          "aria-disabled": "row.disabled",
          "tabindex": "!control.disabled && tabIndex===i+start ? 0 : -1",
          "aria-busy": "pending.has(row.node.value)"
        },
        "children": [
          {
            "tag": "span",
            "class": "tree-indent"
          },
          {
            "tag": "GripVertical",
            "class": "tree-grip",
            "aria-hidden": "true",
            "condition": "canDrag(row)",
            "conditional": true
          },
          {
            "tag": "button",
            "class": "tree-toggle",
            "tabindex": "-1",
            "bindings": {
              "disabled": "row.disabled || !!query",
              "aria-label": "failures.has(row.node.value) ? locale.tree?.retry ?? 'Retry' : row.node.label"
            },
            "condition": "branch(row.node)",
            "conditional": true,
            "children": [
              {
                "tag": "Spinner",
                "class": "tree-loading",
                "condition": "pending.has(row.node.value)",
                "conditional": true
              },
              {
                "tag": "RotateCw",
                "class": "tree-retry",
                "condition": "failures.has(row.node.value)",
                "conditional": true
              },
              {
                "tag": "ChevronRight",
                "conditional": true
              }
            ]
          },
          {
            "tag": "span",
            "class": "tree-spacer",
            "conditional": true
          },
          {
            "tag": "input",
            "class": "sgo-choice-mark",
            "tabindex": "-1",
            "bindings": {
              "aria-label": "row.node.label",
              "disabled": "row.disabled"
            },
            "condition": "checkable",
            "conditional": true
          },
          {
            "tag": "slot",
            "name": "icon",
            "children": [
              {
                "tag": "component",
                "class": "tree-icon",
                "condition": "showIcon",
                "is": "branch(row.node)?row.open?FolderOpen:Folder:File",
                "conditional": true
              }
            ]
          },
          {
            "tag": "SgoTooltip",
            "class": "tree-label",
            "children": [
              {
                "tag": "slot"
              }
            ]
          },
          {
            "tag": "Check",
            "class": "tree-selected",
            "condition": "selected.has(row.node.value)",
            "conditional": true
          },
          {
            "tag": "span",
            "class": "tree-actions",
            "condition": "$slots.actions",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "actions",
                "bindings": {
                  "disabled": "row.disabled"
                }
              }
            ]
          }
        ]
      },
      {
        "tag": "div",
        "condition": "virtual",
        "conditional": true
      },
      {
        "tag": "QueryState",
        "condition": "!rows.length",
        "conditional": true,
        "children": [
          {
            "tag": "template",
            "condition": "$slots.empty",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "empty"
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## tree/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTree } from 'sgo-ui'
const nodes = [
  {value:1,label:'产品中心',children:[
    {value:2,label:'产品设计',children:[{value:3,label:'交互设计'},{value:4,label:'视觉设计'}]},
    {value:5,label:'用户研究',disabled:true}
  ]},
  {value:6,label:'技术中心',children:[{value:7,label:'平台研发'},{value:8,label:'基础架构'}]}
]
const current=ref<number|null>(null)
</script>

<template>
  <SgoTree v-model="current" :options="nodes" :default-expanded-keys="[2]" aria-label="部门" />
  <output>当前编号 {{current ?? '未选择'}}</output>
</template>
```
## tree/Custom
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Star, Pencil } from '@lucide/vue'
import { SgoTree, SgoButton, SgoIcon, useMessageBox, editTree, type TreeNode, type TreeKey } from 'sgo-ui'
const nodes = ref<TreeNode[]>([
  {
    value: 1,
    label: '产品中心',
    children: [
      {
        value: 2,
        label: '产品设计',
        children: [
          { value: 3, label: '交互设计' },
          { value: 4, label: '视觉设计' },
        ],
      },
      { value: 5, label: '用户研究', disabled: true },
    ],
  },
  {
    value: 6,
    label: '技术中心',
    children: [
      { value: 7, label: '平台研发' },
      { value: 8, label: '基础架构' },
    ],
  },
])
const favorites = ref(new Set<TreeKey>())
const box = useMessageBox()
function toggle(key: TreeKey) {
  if (favorites.value.has(key)) favorites.value.delete(key)
  else favorites.value.add(key)
}
async function rename(node: TreeNode) {
  const label = await box.prompt('部门名称', {
    title: '重命名部门',
    initialValue: node.label,
    validate: (value) => (value.trim() ? undefined : '请输入部门名称'),
  })
  if (label !== null)
    nodes.value = editTree(nodes.value, node.value, (item) => [{ ...item, label: label.trim() }])
}
</script>
<template>
  <SgoTree :options="nodes" expand-all actions-trigger="hover" aria-label="部门目录" width="24rem">
    <template #default="{ node }">
      {{ node.label }}
      <SgoIcon v-if="favorites.has(node.value)" status="warning" label="已收藏"
        ><Star fill="currentColor"
      /></SgoIcon>
    </template>
    <template #actions="{ node, disabled }">
      <template v-if="!disabled">
        <SgoButton variant="text"
          :aria-label="'收藏' + node.label"
          :aria-pressed="favorites.has(node.value)"
          @click="toggle(node.value)"
        >
          <Star :fill="favorites.has(node.value) ? 'currentColor' : 'none'" />
        </SgoButton>
        <SgoButton variant="text"
          :aria-label="'重命名' + node.label"
          :icon="Pencil"
          @click="rename(node)"
        />
      </template>
    </template>
  </SgoTree>
</template>
```
## tree/Expand
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTree, SgoButton } from 'sgo-ui'
const nodes = [
  {value:1,label:'产品中心',children:[
    {value:2,label:'产品设计',children:[{value:3,label:'交互设计'},{value:4,label:'视觉设计'}]},
    {value:5,label:'用户研究',disabled:true}
  ]},
  {value:6,label:'技术中心',children:[{value:7,label:'平台研发'},{value:8,label:'基础架构'}]}
]
const keys=ref([2])
</script>

<template>
  <SgoTree :options="nodes" auto-expand-parent accordion v-model:expanded-keys="keys" aria-label="部门目录"/>
  <SgoButton @click="keys=[]">收起全部</SgoButton>
</template>
```
## tree/Lazy
```vue
<script setup lang="ts">
import { SgoTree } from 'sgo-ui'
const nodes=[{value:1,label:'项目文件',isLeaf:false}]
let attempt=0
async function load(){
  await new Promise(resolve=>setTimeout(resolve,400))
  if(!attempt++) throw new Error('加载失败')
  return [{value:2,label:'设计规范'},{value:3,label:'版本记录'}]
}
</script>

<template>
  <SgoTree :options="nodes" :load="load" show-icon aria-label="远程目录"/>
</template>
```
## tree/Permissions
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTree } from 'sgo-ui'
const nodes = [
  {value:1,label:'产品中心',children:[
    {value:2,label:'产品设计',children:[{value:3,label:'交互设计'},{value:4,label:'视觉设计'}]},
    {value:5,label:'用户研究',disabled:true}
  ]},
  {value:6,label:'技术中心',children:[{value:7,label:'平台研发'},{value:8,label:'基础架构'}]}
]
const keys=ref([3])
</script>

<template>
  <SgoTree v-model:checked-keys="keys" :options="nodes" checkable expand-all show-line aria-label="权限"/>
  <output>已勾选 {{ keys.join('、') || '无' }}</output>
</template>
```
## tree/Search
```vue
<script setup lang="ts">
import { Search } from '@lucide/vue'
import { ref } from 'vue'
import { SgoInput, SgoTree } from 'sgo-ui'
const nodes = [
  {value:1,label:'产品中心',children:[
    {value:2,label:'产品设计',children:[{value:3,label:'交互设计'},{value:4,label:'视觉设计'}]},
    {value:5,label:'用户研究',disabled:true}
  ]},
  {value:6,label:'技术中心',children:[{value:7,label:'平台研发'},{value:8,label:'基础架构'}]}
]
const query=ref('设计')
</script>

<template>
  <div style="display:grid;gap:.5rem;width:20rem;max-width:100%;grid-template-columns:minmax(0,1fr)">
    <SgoInput v-model="query" placeholder="搜索部门" clearable width="100%" aria-label="搜索部门">
      <template #prefix><Search/></template>
    </SgoInput>
    <SgoTree :options="nodes" :query="query" show-icon show-line aria-label="组织"/>
  </div>
</template>
```
## tree/SortTree
```vue
<script setup lang="ts">
import {ref} from 'vue'
import {SgoTree,SgoButton} from 'sgo-ui'
const initial=[
  {id:1,name:'需求',items:[{id:2,name:'评审'},{id:3,name:'排期'}]},
  {id:4,name:'开发'},
  {id:5,name:'验收'}
]
const nodes=ref(initial)
</script>

<template>
  <SgoTree v-model:options="nodes" :field-names="{label:'name',value:'id',children:'items'}"
    draggable expand-all show-line aria-label="项目阶段"/>
  <div class="sort-result">
    <output aria-live="polite">顶层顺序 {{ nodes.map(n=>n.name).join(' → ') }}</output>
    <SgoButton @click="nodes=initial">恢复顺序</SgoButton>
  </div>
</template>
<style scoped>
.sort-result{display:flex;gap:.75rem;align-items:center;flex-wrap:wrap;width:100%;font-size:.875rem}
.sort-result output{margin:0;overflow-wrap:anywhere}
</style>
```
## tree/Strict
```vue
<script setup lang="ts">
import { SgoTree } from 'sgo-ui'
const nodes = [
  {value:1,label:'产品中心',children:[
    {value:2,label:'产品设计',children:[{value:3,label:'交互设计'},{value:4,label:'视觉设计'}]},
    {value:5,label:'用户研究',disabled:true}
  ]},
  {value:6,label:'技术中心',children:[{value:7,label:'平台研发'},{value:8,label:'基础架构'}]}
]
</script>

<template>
  <SgoTree :options="nodes" :selectable="false" checkable check-strictly :default-checked-keys="[3]" default-expand-all aria-label="独立授权"/>
</template>
```
## tree/Tree
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTree } from 'sgo-ui'
const nodes=[{label:'产品部',value:1,children:[{label:'设计组',value:2},{label:'研发组',value:3}]},{label:'市场部',value:4}]
const keys=ref([2])
</script>

<template>
  <SgoTree v-model="keys" :options="nodes" multiple expand-all aria-label="选择多个部门" />
  <output>已选编号 {{ keys.join('、') || '无' }}</output>
</template>
```
## tree/VirtualTree
```vue
<script setup lang="ts">
import { SgoTree } from 'sgo-ui'
const nodes=Array.from({length:5000},(_,value)=>({label:'项目 '+value,value}))
</script>

<template>
  <SgoTree aria-label="项目目录" virtual :options="nodes" :height="216" show-icon/>
</template>
```
