# SgoTreeSelect · 0.1.0-alpha.5
在下拉树中选取节点，明确父节点是否可选。
## 公开接口
```json
{
  "props": {
    "maxTagTextLength": {
      "type": "number | undefined",
      "required": false,
      "description": "多选标签的最大字符数，超出时用省略号并保留完整提示。自定义标签自行处理。"
    },
    "autoComplete": {
      "type": "string | undefined",
      "required": false,
      "description": "搜索框的浏览器自动填充提示，默认关闭。"
    },
    "maxLength": {
      "type": "number | undefined",
      "required": false,
      "description": "限制搜索框输入长度，不截断已选值。"
    },
    "defaultValue": {
      "type": "TreeKey | TreeKey[] | undefined",
      "required": false,
      "description": "初始选择或输入内容，仅在初始化且未提供模型值时使用。"
    },
    "loading": {
      "type": "Loading | undefined",
      "required": false,
      "description": "远程加载选项时保留当前选择并显示加载反馈。"
    },
    "placement": {
      "type": "\"top\" | \"bottom\" | \"auto\" | \"topLeft\" | \"topRight\" | \"bottomLeft\" | \"bottomRight\" | undefined",
      "required": false,
      "description": "展开方向，auto 根据可用空间选择上下方向。"
    },
    "popupMatchSelectWidth": {
      "type": "number | boolean | undefined",
      "required": false,
      "description": "数字指定面板像素宽度，false 按内容展开。"
    },
    "open": {
      "type": "boolean | undefined",
      "required": false,
      "description": "可用 v-model:open 控制面板，选中值独立保存。"
    },
    "defaultOpen": {
      "type": "boolean | undefined",
      "required": false,
      "description": "未绑定 open 时首次显示面板。"
    },
    "showSearch": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许输入关键词，优先于 searchable。"
    },
    "allowClear": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示清空操作，优先于 clearable。"
    },
    "maxTagCount": {
      "type": "number | undefined",
      "required": false,
      "description": "可见标签数量，零表示只显示折叠计数。"
    },
    "variant": {
      "type": "SgoFieldVariant | undefined",
      "required": false,
      "description": "输入外观，省略时继承提供器，默认 outlined。"
    },
    "status": {
      "type": "SgoValidationStatus | undefined",
      "required": false,
      "description": "展示字段反馈。error 标记输入无效，FormItem 校验错误优先。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "继承提供器尺寸，局部值优先。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁用选择与清空，省略时继承上层配置。"
    },
    "clearable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "有已选值时显示清空按钮。"
    },
    "placeholder": {
      "type": "string | undefined",
      "required": false,
      "description": "未选择时的提示文字。"
    },
    "disabledKeys": {
      "type": "readonly TreeKey[] | undefined",
      "required": false,
      "description": "按选项值额外禁用指定项，不修改原始数据。"
    },
    "collapseTags": {
      "type": "number | undefined",
      "required": false,
      "description": "折叠后最多直接展示的标签数，其余以数量显示。"
    },
    "collapseTagsTooltip": {
      "type": "boolean | undefined",
      "required": false,
      "description": "在折叠计数上展示隐藏选项的提示。"
    },
    "showSelectAll": {
      "type": "boolean | undefined",
      "required": false,
      "description": "展示批量选择入口，跳过不可选项。"
    },
    "filterMethod": {
      "type": "((query: string, node: TreeNode, path: TreeNode[]) => boolean) | undefined",
      "required": false,
      "description": "自定义筛选条件，返回 true 时保留该项。"
    },
    "searchable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许输入查询词筛选候选项。"
    },
    "load": {
      "type": "BranchLoader | undefined",
      "required": false,
      "description": "按需获取子节点。未加载的分支须设 isLeaf 为 false 且省略 children。"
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
    "leafOnly": {
      "type": "boolean | undefined",
      "required": false,
      "description": "限制为叶节点选择，父级用于展开。"
    },
    "showPath": {
      "type": "boolean | undefined",
      "required": false,
      "description": "在选中结果中展示完整层级路径。"
    },
    "separator": {
      "type": "string | undefined",
      "required": false,
      "description": "展示路径时各层标签之间的分隔符。"
    },
    "modelValue": {
      "type": "TreeKey | TreeKey[] | null | undefined",
      "required": false,
      "description": "单选为节点键或 null，多选为节点键数组。"
    },
    "expandedKeys": {
      "type": "TreeKey[] | undefined",
      "required": false,
      "description": "展开的节点键，传入空数组收起全部节点。"
    }
  },
  "events": [
    "change",
    "load-error",
    "open-change",
    "update:expandedKeys",
    "update:modelValue",
    "update:open"
  ],
  "slots": [
    "collapse",
    "empty",
    "footer",
    "header",
    "label",
    "loadingIcon",
    "option",
    "panel",
    "search",
    "suffix",
    "tag"
  ],
  "members": [
    "clear",
    "close",
    "collapseAll",
    "focus"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "SgoSelect",
    "bindings": {
      "disabled": "disabled"
    },
    "children": [
      {
        "tag": "template",
        "condition": "$slots.label",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "label"
          }
        ]
      },
      {
        "tag": "template",
        "condition": "$slots.tag",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "tag"
          }
        ]
      },
      {
        "tag": "template",
        "condition": "$slots.collapse",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "collapse"
          }
        ]
      },
      {
        "tag": "template",
        "children": [
          {
            "tag": "slot",
            "name": "header"
          },
          {
            "tag": "SelectionScope",
            "condition": "showSelectAll&&(multiple||checkable)",
            "conditional": true
          }
        ]
      },
      {
        "tag": "template",
        "condition": "$slots.suffix",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "suffix"
          }
        ]
      },
      {
        "tag": "template",
        "condition": "$slots.search",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "search"
          }
        ]
      },
      {
        "tag": "template",
        "condition": "$slots.panel",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "panel"
          }
        ]
      },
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
      },
      {
        "tag": "template",
        "condition": "$slots.footer",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "footer"
          }
        ]
      },
      {
        "tag": "template",
        "children": [
          {
            "tag": "span",
            "class": "tree-choice",
            "children": [
              {
                "tag": "button",
                "bindings": {
                  "disabled": "option.disabled",
                  "aria-label": "(failed.has(option.value as TreeKey)?treeText.retry:isOpen(option.value as TreeKey)?treeText.collapse:treeText.expand)+' '+option.label",
                  "aria-busy": "pending.has(option.value as TreeKey) || undefined",
                  "aria-expanded": "isOpen(option.value as TreeKey)"
                },
                "condition": "lookup.get(option.value as TreeKey)?.branch",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "loadingIcon",
                    "condition": "pending.has(option.value as TreeKey)",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "Spinner",
                        "class": "sgo-select__loading"
                      }
                    ]
                  },
                  {
                    "tag": "RotateCw",
                    "condition": "failed.has(option.value as TreeKey)",
                    "conditional": true
                  },
                  {
                    "tag": "ChevronRight",
                    "conditional": true
                  }
                ]
              },
              {
                "tag": "input",
                "tabindex": "-1",
                "aria-hidden": "true",
                "class": "sgo-option-mark sgo-choice-mark",
                "bindings": {
                  "disabled": "option.disabled"
                },
                "condition": "(multiple||checkable)&&!lookup.get(option.value as TreeKey)?.[expandOption]",
                "conditional": true
              },
              {
                "tag": "SgoTooltip",
                "class": "tree-choice-label",
                "children": [
                  {
                    "tag": "slot",
                    "name": "option"
                  }
                ]
              },
              {
                "tag": "small",
                "class": "tree-choice-hint",
                "condition": "lookup.get(option.value as TreeKey)?.branch&&!option.disabled",
                "conditional": true
              }
            ]
          }
        ]
      },
      {
        "tag": "template",
        "condition": "$slots.loadingIcon",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "loadingIcon"
          }
        ]
      }
    ]
  }
]
```
## tree-select/CheckDept
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from 'sgo-ui'

const nodes = [
  { label:'研发中心', value:'研发中心', children:[
    { label:'平台组', value:'平台组' },
    { label:'应用组', value:'应用组' }
  ]},
  { label:'市场中心', value:'市场中心', children:[
    { label:'推广组', value:'推广组' }
  ]}
]
const selected = ref<string[]>(['平台组'])
</script>

<template>
  <SgoTreeSelect v-model="selected" :options="nodes" checkable expand-all clearable
    placeholder="联动勾选" aria-label="联动勾选"/>
  <output>已选 {{ selected.join("、") || "无" }}</output>
</template>
```
## tree-select/DeptPath
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from 'sgo-ui'
const nodes = [
  {label:'华东',value:1,children:[{label:'运营组',value:2},{label:'销售组',value:3}]},
  {label:'华南',value:4,children:[{label:'运营组',value:5}]}
]
const value = ref(2)
const expanded = ref([1,4])
</script>
<template>
  <SgoTreeSelect v-model="value" v-model:expanded-keys="expanded" :options="nodes"
    leaf-only show-path :disabled-keys="[3]" clearable aria-label="所属区域"/>
</template>
```
## tree-select/IndependentDept
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from 'sgo-ui'

const nodes = [
  { label:'研发中心', value:'研发中心', children:[
    { label:'平台组', value:'平台组' },
    { label:'应用组', value:'应用组' }
  ]},
  { label:'市场中心', value:'市场中心', children:[
    { label:'推广组', value:'推广组' }
  ]}
]
const selected = ref<string[]>(['研发中心'])
</script>

<template>
  <SgoTreeSelect v-model="selected" :options="nodes" checkable check-strictly expand-all clearable
    placeholder="独立勾选" aria-label="独立勾选"/>
  <output>已选 {{ selected.join("、") || "无" }}</output>
</template>
```
## tree-select/Leaf
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from 'sgo-ui'

const nodes = [
  { label:'研发中心', value:'研发中心', children:[
    { label:'平台组', value:'平台组' },
    { label:'应用组', value:'应用组' }
  ]},
  { label:'市场中心', value:'市场中心', children:[
    { label:'推广组', value:'推广组' }
  ]}
]
const selected = ref<string | null>('平台组')
</script>

<template>
  <SgoTreeSelect v-model="selected" :options="nodes" leaf-only expand-all clearable
    placeholder="只选小组" aria-label="只选小组"/>
</template>
```
## tree-select/MappedTreeSelect
```vue
<script setup lang="ts">
import { SgoTreeSelect } from 'sgo-ui'
const regions = [
  {id:0,name:'华东',items:[{id:1,name:'杭州'},{id:2,name:'上海'}]},
  {id:3,name:'华南',items:[{id:4,name:'广州'}]}
]
const fields={value:'id',label:'name',children:'items'}
</script>

<template>
  <SgoTreeSelect :options="regions" :field-names="fields" leaf-only aria-label="城市" clearable>
    <template #option="{node}">{{node?.label}}<small v-if="node?.children">（{{node.children.length}}）</small></template>
  </SgoTreeSelect>
</template>
```
## tree-select/MultiDept
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from 'sgo-ui'

const nodes = [
  { label:'研发中心', value:'研发中心', children:[
    { label:'平台组', value:'平台组' },
    { label:'应用组', value:'应用组' }
  ]},
  { label:'市场中心', value:'市场中心', children:[
    { label:'推广组', value:'推广组' }
  ]}
]
const selected = ref<string[]>(['平台组','推广组'])
</script>

<template>
  <SgoTreeSelect v-model="selected" :options="nodes" multiple :max-tag-count="1" expand-all clearable
    placeholder="选择多个部门" aria-label="选择多个部门"/>
  <output>已选 {{ selected.join("、") || "无" }}</output>
</template>
```
## tree-select/Search
```vue
<script setup lang="ts">
import { SgoTreeSelect } from 'sgo-ui'

const options = [
  { label: '研发中心', value: 'dev', children: [
    { label: '平台组', value: 'platform' },
    { label: '应用组', value: 'app' },
  ] },
  { label: '市场中心', value: 'marketing', children: [
    { label: '推广组', value: 'promotion' },
  ] },
]
</script>

<template>
  <SgoTreeSelect :options="options" show-search allow-clear placeholder="搜索部门或小组" aria-label="所属团队" />
</template>
```
## tree-select/TreeBatch
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from 'sgo-ui'
const nodes=[{label:'华东',value:1,children:[{label:'上海',value:2},{label:'杭州',value:3},{label:'南京',value:4,disabled:true}]},{label:'华南',value:5,children:[{label:'广州',value:6},{label:'深圳',value:7}]}]
const value=ref([6,7])
</script>

<template>
  <SgoTreeSelect aria-label="批量选择城市" :options="nodes" v-model="value" multiple leaf-only show-select-all :collapse-tags="1" clearable/>
</template>
```
## tree-select/TreeFilter
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Search, ChevronsDownUp, ChevronsUpDown } from '@lucide/vue'
import { SgoTreeSelect, SgoInput, SgoButton, SgoTooltip } from 'sgo-ui'
const tree = ref<InstanceType<typeof SgoTreeSelect>>()
const nodes=[{label:'华东',value:1,children:[{label:'上海',value:2},{label:'杭州',value:3},{label:'南京',value:4,disabled:true}]},{label:'华南',value:5,children:[{label:'广州',value:6},{label:'深圳',value:7}]}]
const codes:Record<string,string>={2:'sh',3:'hz',4:'nj',6:'gz',7:'sz'}
function filter(q:string,node:{value:string|number;label:string}){
  return node.label.includes(q)||!!codes[node.value]?.includes(q.toLowerCase())
}
</script>

<template>
  <SgoTreeSelect ref="tree" aria-label="按名称或拼音选择城市" :options="nodes" :filter-method="filter" clearable>
    <template #search="{query,update}">
      <div class="tree-tools">
        <SgoInput width="100%" clearable aria-label="搜索城市" placeholder="名称或拼音"
          :model-value="query" @update:model-value="update">
          <template #prefix><Search/></template>
        </SgoInput>
        <SgoTooltip title="全部展开" :trigger="['hover','focus']">
          <SgoButton variant="text" aria-label="全部展开" @click="tree?.expandAll()">
            <template #icon><ChevronsUpDown/></template>
          </SgoButton>
        </SgoTooltip>
        <SgoTooltip title="全部收起" :trigger="['hover','focus']">
          <SgoButton variant="text" aria-label="全部收起" @click="tree?.collapseAll()">
            <template #icon><ChevronsDownUp/></template>
          </SgoButton>
        </SgoTooltip>
      </div>
    </template>
  </SgoTreeSelect>
</template>

<style scoped>
.tree-tools {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--sgo-spacing-xs);
}
</style>
```
## tree-select/TreePanel
```vue
<script setup lang="ts">
import { SgoTreeSelect, SgoTree } from 'sgo-ui'
const nodes=[{label:'华东',value:1,children:[{label:'上海',value:2},{label:'杭州',value:3},{label:'南京',value:4,disabled:true}]},{label:'华南',value:5,children:[{label:'广州',value:6},{label:'深圳',value:7}]}]
</script>

<template>
  <SgoTreeSelect aria-label="选择地区" :options="nodes" :searchable="false" clearable>
    <template #panel="{update,close,value}">
      <SgoTree aria-label="地区目录" :options="nodes" :model-value="value" width="15rem" show-icon expand-all @change="key=>{update(key);close()}"/>
    </template>
  </SgoTreeSelect>
</template>
```
## tree-select/TreeRemote
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from 'sgo-ui'
const nodes=[{label:'全国',value:0,isLeaf:false}]
const requests=ref(0)
async function load(){
  requests.value++
  await new Promise(resolve=>setTimeout(resolve,500))
  return [{label:'上海',value:1},{label:'杭州',value:2}]
}
</script>

<template>
  <SgoTreeSelect aria-label="按需加载城市" :options="nodes" :load="load" leaf-only clearable placeholder="选择城市"/>
  <output>请求次数 {{requests}}</output>
</template>
```
## tree-select/TreeSelect
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from 'sgo-ui'

const nodes = [
  { label:'研发中心', value:'研发中心', children:[
    { label:'平台组', value:'平台组' },
    { label:'应用组', value:'应用组' }
  ]},
  { label:'市场中心', value:'市场中心', children:[
    { label:'推广组', value:'推广组' }
  ]}
]
const selected = ref<string | null>(null)
</script>

<template>
  <SgoTreeSelect v-model="selected" :options="nodes" expand-all clearable
    placeholder="选择部门或小组" aria-label="选择部门或小组"/>
</template>
```
