# SgoCascader · 0.1.0-alpha.5
逐级选择有路径关系的数据，例如省市区。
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
      "type": "Value | undefined",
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
    "multiple": {
      "type": "boolean | undefined",
      "required": false,
      "description": "启用多选，模型使用数组。"
    },
    "checkStrictly": {
      "type": "boolean | undefined",
      "required": false,
      "description": "取消父子联动，允许独立选择父级。"
    },
    "expandTrigger": {
      "type": "\"hover\" | \"click\" | undefined",
      "required": false,
      "description": "通过点击或悬浮展开下一级。"
    },
    "load": {
      "type": "BranchLoader | undefined",
      "required": false,
      "description": "按需获取子节点。未加载的分支须设 isLeaf 为 false 且省略 children。"
    },
    "searchable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许输入查询词筛选候选项。"
    },
    "separator": {
      "type": "string | undefined",
      "required": false,
      "description": "展示路径时各层标签之间的分隔符。"
    },
    "showSelectAll": {
      "type": "boolean | undefined",
      "required": false,
      "description": "展示批量选择入口，跳过不可选项。"
    },
    "filterMethod": {
      "type": "((query: string, path: TreeNode[]) => boolean) | undefined",
      "required": false,
      "description": "自定义筛选条件，返回 true 时保留该项。"
    },
    "modelValue": {
      "type": "Value | undefined",
      "required": false,
      "description": "单选为从根到选中节点的键路径，多选为路径数组，清空为 []。"
    }
  },
  "events": [
    "change",
    "expand-change",
    "load-error",
    "open-change",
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
            "condition": "multiple&&showSelectAll",
            "conditional": true
          }
        ]
      },
      {
        "tag": "template",
        "condition": "$slots.panel || columns[0]?.length || !loading",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "panel",
            "children": [
              {
                "tag": "div",
                "class": "sgo-cascade",
                "condition": "columns[0]?.length",
                "conditional": true,
                "children": [
                  {
                    "tag": "div",
                    "class": "sgo-cascade-col",
                    "children": [
                      {
                        "tag": "div",
                        "tabindex": "-1",
                        "role": "option",
                        "bindings": {
                          "aria-expanded": "r.branch&&!query?preview[i]===r.node.value:undefined",
                          "aria-busy": "pending.has(r.node.value) || undefined",
                          "aria-disabled": "r.disabled",
                          "aria-selected": "all(targets(r))"
                        },
                        "children": [
                          {
                            "tag": "input",
                            "class": "sgo-choice-mark",
                            "tabindex": "-1",
                            "bindings": {
                              "aria-label": "r.label",
                              "disabled": "r.disabled"
                            },
                            "condition": "multiple||(checkStrictly&&!query)",
                            "conditional": true
                          },
                          {
                            "tag": "span",
                            "class": "sgo-cascade-label",
                            "children": [
                              {
                                "tag": "slot",
                                "name": "option"
                              }
                            ]
                          },
                          {
                            "tag": "slot",
                            "name": "loadingIcon",
                            "condition": "pending.has(r.node.value)",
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
                            "bindings": {
                              "aria-label": "locale.tree?.retry"
                            },
                            "condition": "failed.has(r.node.value)",
                            "conditional": true
                          },
                          {
                            "tag": "ChevronRight",
                            "condition": "r.branch&&!query",
                            "conditional": true
                          },
                          {
                            "tag": "Check",
                            "aria-hidden": "true",
                            "condition": "!multiple",
                            "conditional": true
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "QueryState",
                "condition": "!loading",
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
## cascader/CascadeBatch
```vue
<script setup lang="ts">
import { SgoCascader } from 'sgo-ui'
const nodes=[{label:'华东',value:1,children:[{label:'上海',value:2},{label:'杭州',value:3},{label:'南京',value:4,disabled:true}]},{label:'华南',value:5,children:[{label:'广州',value:6},{label:'深圳',value:7}]}]
</script>

<template>
  <SgoCascader aria-label="开始区域" :options="nodes" multiple :max-tag-count="1" searchable show-select-all clearable placeholder="选择开始区域"/>
</template>
```
## cascader/Cascader
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCascader } from 'sgo-ui'
const nodes=[{label:'产品部',value:1,children:[{label:'设计组',value:2},{label:'研发组',value:3}]},{label:'市场部',value:4}]
const path=ref<number[]>([])
</script>

<template>
  <SgoCascader aria-label="所属部门" v-model="path" :options="nodes" clearable />
  <output>路径键 {{ path.join(' / ') || '未选择' }}</output>
</template>
```
## cascader/FindPath
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Search } from '@lucide/vue'
import { SgoCascader, SgoInput } from 'sgo-ui'
const nodes=[{label:'华东',value:1,children:[{label:'运营组',value:2},{label:'销售组',value:3,disabled:true}]},{label:'华南',value:4,children:[{label:'运营组',value:5}]}]
const path=ref<(number|string)[]>([])
</script>

<template>
  <SgoCascader v-model="path" searchable clearable :options="nodes" aria-label="查找团队">
    <template #search="{query,update}">
      <SgoInput width="100%" clearable aria-label="查找团队" placeholder="搜索区域或组名"
        :model-value="query" @update:model-value="update">
        <template #prefix><Search/></template>
      </SgoInput>
    </template>
  </SgoCascader>
  <output>{{path.join(' / ') || '未选择'}}</output>
</template>
```
## cascader/HoverPaths
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCascader } from 'sgo-ui'
const nodes=[{label:'研发中心',value:1,children:[{label:'平台组',value:2},{label:'应用组',value:3}]},{label:'市场部',value:4}]
const value=ref<(string|number)[]>([])
</script>

<template>
  <SgoCascader aria-label="所属团队" :options="nodes" expand-trigger="hover" v-model="value"/>
  <output>{{value.join(" / ")}}</output>
</template>
```
## cascader/LazyPath
```vue
<script setup lang="ts">
import { SgoCascader } from 'sgo-ui'
const nodes=[{label:'全国',value:0,isLeaf:false}]
async function load(){
  await new Promise(resolve=>setTimeout(resolve,500))
  return [{label:'上海',value:1},{label:'杭州',value:2}]
}
</script>

<template>
  <SgoCascader aria-label="城市路径" :options="nodes" :load="load" searchable clearable/>
</template>
```
## cascader/ManyPaths
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCascader } from 'sgo-ui'
const paths=ref([[1,2],[1,3],[4]])
const nodes=[{label:'研发中心',value:1,children:[{label:'平台组',value:2},{label:'应用组',value:3}]},{label:'市场部',value:4}]
</script>

<template>
  <SgoCascader v-model="paths" aria-label="授权部门" :options="nodes" multiple check-strictly clearable/>
</template>
```
## cascader/MappedPath
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCascader } from 'sgo-ui'
const regions = [
  {id:0,name:'华东',items:[{id:1,name:'杭州'},{id:2,name:'上海'}]},
  {id:3,name:'华南',items:[{id:4,name:'广州'}]}
]
const fields={value:'id',label:'name',children:'items'}
const value=ref([0,1])
</script>

<template>
  <SgoCascader v-model="value" :options="regions" :field-names="fields" clearable aria-label="城市">
    <template #label="{node}">{{node?.label}}</template>
  </SgoCascader>
  <output>路径 {{value.join(' / ')||'未选择'}}</output>
</template>
```
## cascader/Search
```vue
<script setup lang="ts">
import { SgoCascader } from 'sgo-ui'

const options = [
  { label: '浙江', value: 'zj', children: [
    { label: '杭州', value: 'hz' },
    { label: '宁波', value: 'nb' },
  ] },
  { label: '江苏', value: 'js', children: [
    { label: '苏州', value: 'sz' },
    { label: '南京', value: 'nj' },
  ] },
]
</script>

<template>
  <SgoCascader :options="options" show-search allow-clear placeholder="搜索省份或城市" aria-label="开始城市" />
</template>
```
## cascader/StrictPath
```vue
<script setup lang="ts">
import { SgoCascader } from 'sgo-ui'
const nodes=[{label:'华东',value:1,children:[{label:'上海',value:2},{label:'杭州',value:3},{label:'南京',value:4,disabled:true}]},{label:'华南',value:5,children:[{label:'广州',value:6},{label:'深圳',value:7}]}]
</script>

<template>
  <SgoCascader aria-label="区域或城市" :options="nodes" check-strictly clearable/>
</template>
```
