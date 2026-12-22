# SgoSelect · 0.1.0-alpha.5
从平铺或分组选项中单选、多选或搜索。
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
      "type": "SelectValue | SelectValue[] | undefined",
      "required": false,
      "description": "初始选择或输入内容，仅在初始化且未提供模型值时使用。"
    },
    "maxCount": {
      "type": "number | undefined",
      "required": false,
      "description": "多选数量上限，达到后仍可取消选择。优先于 multipleLimit。"
    },
    "maxTagCount": {
      "type": "number | undefined",
      "required": false,
      "description": "最多显示的标签数，零表示只显示折叠计数。"
    },
    "allowClear": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示清空按钮，优先于 clearable。"
    },
    "showSearch": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许搜索，远程查询始终启用搜索。"
    },
    "open": {
      "type": "boolean | undefined",
      "required": false,
      "description": "受控展开状态，配合 v-model:open，不改变已选值。"
    },
    "defaultOpen": {
      "type": "boolean | undefined",
      "required": false,
      "description": "非受控选择器首次挂载时是否展开。"
    },
    "popupMatchSelectWidth": {
      "type": "number | boolean | undefined",
      "required": false,
      "description": "下拉宽度默认跟随触发器，false 按内容，数字为像素宽度。"
    },
    "virtualItemHeight": {
      "type": "number | undefined",
      "required": false,
      "description": "固定选项高度（像素），启用平铺列表虚拟滚动。分组时回退至完整渲染。"
    },
    "options": {
      "type": "readonly SelectSource[]",
      "required": true,
      "description": "选项数据源，自定义字段名通过 fieldNames 映射。"
    },
    "fieldNames": {
      "type": "Partial<Record<\"disabled\" | \"label\" | \"value\" | \"group\" | \"keywords\", string>> | undefined",
      "required": false,
      "description": "将标准字段名映射到业务数据中的实际键名。"
    },
    "collapseTagsTooltip": {
      "type": "boolean | undefined",
      "required": false,
      "description": "在折叠计数上展示隐藏选项的提示。"
    },
    "showOverflowTooltip": {
      "type": "boolean | undefined",
      "required": false,
      "description": "选项文本溢出时显示完整内容。"
    },
    "searchPlaceholder": {
      "type": "string | undefined",
      "required": false,
      "description": "搜索框为空时的提示文案。"
    },
    "selectedOptions": {
      "type": "readonly SelectSource[] | undefined",
      "required": false,
      "description": "补充当前列表之外的选中项，用于远程分页时回显标签。"
    },
    "disabledKeys": {
      "type": "readonly SelectValue[] | undefined",
      "required": false,
      "description": "按选项值额外禁用指定项，不修改原始数据。"
    },
    "multiple": {
      "type": "boolean | undefined",
      "required": false,
      "description": "启用多选，模型使用数组。"
    },
    "multipleLimit": {
      "type": "number | undefined",
      "required": false,
      "description": "多选数量上限，达到上限后仍可取消已有选择。"
    },
    "collapseTags": {
      "type": "number | undefined",
      "required": false,
      "description": "折叠后最多直接展示的标签数，其余以数量显示。"
    },
    "showSelectAll": {
      "type": "boolean | undefined",
      "required": false,
      "description": "展示批量选择入口，跳过不可选项。"
    },
    "clearable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提供清空当前值的入口。"
    },
    "searchable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许输入查询词筛选候选项。"
    },
    "remote": {
      "type": "boolean | undefined",
      "required": false,
      "description": "由调用方监听 search 并提供查询结果，跳过本地过滤。"
    },
    "filterMethod": {
      "type": "((query: string, option: SelectOption) => boolean) | undefined",
      "required": false,
      "description": "自定义筛选条件，返回 true 时保留该项。"
    },
    "loading": {
      "type": "Loading | undefined",
      "required": false,
      "description": "远程查询期间禁止选择旧候选，追加分页时已有项仍可选。请求完成后由调用方恢复。"
    },
    "hasMore": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标记还有后续数据，配合 load-more 请求下一页。"
    },
    "loadMoreError": {
      "type": "string | boolean | undefined",
      "required": false,
      "description": "追加失败传 true，字符串覆盖默认提示。暂停自动请求，点击重试仍触发 load-more。重试时清空。"
    },
    "loadError": {
      "type": "string | boolean | undefined",
      "required": false,
      "description": "首次加载或查询失败传 true，字符串覆盖默认提示。重试触发 retry 并携带当前关键词。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止用户选择该项或操作整个控件。"
    },
    "required": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标记为必填，表单规则由 FormItem 管理。"
    },
    "variant": {
      "type": "SgoFieldVariant | undefined",
      "required": false,
      "description": "输入外观，省略时继承提供器，默认 outlined。"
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
    "radius": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "自定义圆角，省略时沿用主题设置。"
    },
    "maxListboxHeight": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "选项区域最大高度，超出后在面板内滚动。"
    },
    "placement": {
      "type": "\"top\" | \"bottom\" | \"auto\" | \"topLeft\" | \"topRight\" | \"bottomLeft\" | \"bottomRight\" | undefined",
      "required": false,
      "description": "面板相对于触发位置的展开方向。"
    },
    "placeholder": {
      "type": "string | undefined",
      "required": false,
      "description": "未输入或未选择时显示的提示。"
    },
    "emptyText": {
      "type": "string | undefined",
      "required": false,
      "description": "无匹配结果时展示的说明。"
    },
    "name": {
      "type": "string | undefined",
      "required": false,
      "description": "提交表单时使用的字段名。"
    },
    "status": {
      "type": "SgoValidationStatus | undefined",
      "required": false,
      "description": "语义状态，影响当前项的视觉反馈。"
    },
    "modelValue": {
      "type": "Value | undefined",
      "required": false,
      "description": "单选时保存选项值或 null，多选时保存值数组。"
    }
  },
  "events": [
    "change",
    "clear",
    "load-more",
    "open-change",
    "remove-tag",
    "retry",
    "search",
    "update:modelValue",
    "update:open",
    "visible-change"
  ],
  "slots": [
    "collapse",
    "empty",
    "footer",
    "header",
    "label",
    "loading",
    "loadingIcon",
    "option",
    "panel",
    "prefix",
    "search",
    "suffix",
    "tag"
  ],
  "members": [
    "blur",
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
    "tag": "div",
    "class": "sgo-select",
    "children": [
      {
        "tag": "div",
        "class": "sgo-input sgo-select__trigger",
        "children": [
          {
            "tag": "slot",
            "name": "prefix",
            "children": [
              {
                "tag": "Search",
                "class": "sgo-select-search-icon",
                "aria-hidden": "true",
                "condition": "searchable",
                "conditional": true
              }
            ]
          },
          {
            "tag": "div",
            "class": "sgo-select__values",
            "children": [
              {
                "tag": "template",
                "condition": "multiple",
                "conditional": true,
                "children": [
                  {
                    "tag": "span",
                    "class": "sgo-select__tag",
                    "children": [
                      {
                        "tag": "SgoTooltip",
                        "bindings": {
                          "disabled": "!showOverflowTooltip"
                        },
                        "children": [
                          {
                            "tag": "slot",
                            "name": "tag"
                          }
                        ]
                      },
                      {
                        "tag": "button",
                        "bindings": {
                          "aria-label": "labels.remove+' '+item.label"
                        },
                        "condition": "!locked(item) && !control.disabled",
                        "conditional": true,
                        "children": [
                          {
                            "tag": "X"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "tag": "SgoTooltip",
                    "class": "sgo-select__tag",
                    "bindings": {
                      "disabled": "!collapseTagsTooltip",
                      "tabindex": "control.disabled ? -1 : 0"
                    },
                    "condition": "hidden.length",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "collapse"
                      },
                      {
                        "tag": "template",
                        "children": [
                          {
                            "tag": "span"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "SgoTooltip",
                "class": "sgo-select__entry",
                "bindings": {
                  "disabled": "open || multiple || !chosen.length || !showOverflowTooltip"
                },
                "children": [
                  {
                    "tag": "span",
                    "class": "sgo-select-label",
                    "aria-hidden": "true",
                    "condition": "!multiple&&chosen.length&&(!open||!searchable||$slots.search)",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "label"
                      }
                    ]
                  },
                  {
                    "tag": "input",
                    "role": "combobox",
                    "bindings": {
                      "disabled": "control.disabled",
                      "aria-expanded": "open",
                      "aria-busy": "isLoading || undefined",
                      "aria-controls": "uid+'-list'",
                      "aria-autocomplete": "searchable?'list':'none'",
                      "aria-required": "required || field?.required.value",
                      "aria-invalid": "!!field?.error.value || status==='error'",
                      "aria-describedby": "describeField($attrs['aria-describedby'], field?.description.value)",
                      "aria-activedescendant": "open && keyboardActive && !$slots.panel && active>=0 ? uid+'-'+active : undefined"
                    }
                  }
                ]
              }
            ]
          },
          {
            "tag": "button",
            "bindings": {
              "aria-label": "locale.input.clear"
            },
            "condition": "(allowClear ?? clearable) && !control.disabled && chosen.some(o=>!locked(o))",
            "conditional": true,
            "children": [
              {
                "tag": "CircleX"
              }
            ]
          },
          {
            "tag": "slot",
            "name": "suffix",
            "children": [
              {
                "tag": "slot",
                "name": "loadingIcon",
                "condition": "showLoading && (!open || $slots.panel)",
                "conditional": true,
                "children": [
                  {
                    "tag": "Spinner",
                    "class": "sgo-select__loading"
                  }
                ]
              },
              {
                "tag": "ChevronDown",
                "class": "sgo-select__arrow",
                "conditional": true
              }
            ]
          }
        ]
      },
      {
        "tag": "template",
        "condition": "name",
        "conditional": true,
        "children": [
          {
            "tag": "input",
            "bindings": {
              "disabled": "control.disabled"
            }
          }
        ]
      },
      {
        "tag": "div",
        "class": "sgo-select__panel",
        "condition": "open",
        "children": [
          {
            "tag": "div",
            "class": "sgo-select__search",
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
            "tag": "slot",
            "name": "header"
          },
          {
            "tag": "div",
            "role": "listbox",
            "bindings": {
              "aria-multiselectable": "multiple"
            },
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
            "conditional": true,
            "children": [
              {
                "tag": "SelectionScope",
                "bindings": {
                  "disabled": "control.disabled || isLoading || (!all && values.length>=limit)"
                },
                "condition": "multiple && showSelectAll",
                "conditional": true
              },
              {
                "tag": "div",
                "role": "listbox",
                "bindings": {
                  "aria-multiselectable": "multiple",
                  "aria-busy": "isLoading"
                },
                "children": [
                  {
                    "tag": "div",
                    "aria-hidden": "true",
                    "condition": "itemHeight",
                    "conditional": true
                  },
                  {
                    "tag": "template",
                    "children": [
                      {
                        "tag": "div",
                        "class": "sgo-select__group",
                        "condition": "o.group && o.group!==filtered[i-1]?.group",
                        "conditional": true
                      },
                      {
                        "tag": "div",
                        "role": "option",
                        "bindings": {
                          "aria-setsize": "filtered.length",
                          "aria-posinset": "i+1",
                          "aria-selected": "selected.has(o.value)",
                          "aria-disabled": "disabled(o)"
                        },
                        "children": [
                          {
                            "tag": "input",
                            "class": "sgo-option-mark sgo-choice-mark",
                            "aria-hidden": "true",
                            "tabindex": "-1",
                            "bindings": {
                              "disabled": "disabled(o)"
                            },
                            "condition": "multiple&&!o[treeMarker]",
                            "conditional": true
                          },
                          {
                            "tag": "slot",
                            "name": "option",
                            "bindings": {
                              "disabled": "disabled(o)"
                            },
                            "children": [
                              {
                                "tag": "SgoTooltip",
                                "bindings": {
                                  "disabled": "!showOverflowTooltip"
                                }
                              }
                            ]
                          },
                          {
                            "tag": "Check",
                            "class": "sgo-select__check",
                            "aria-hidden": "true",
                            "condition": "!multiple",
                            "conditional": true
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "tag": "div",
                    "aria-hidden": "true",
                    "condition": "itemHeight",
                    "conditional": true
                  }
                ]
              },
              {
                "tag": "div",
                "class": "sgo-select__waiting",
                "aria-hidden": "true",
                "condition": "isLoading && !showLoading && !filtered.length",
                "conditional": true
              },
              {
                "tag": "QueryState",
                "condition": "showLoading",
                "conditional": true,
                "children": [
                  {
                    "tag": "template",
                    "condition": "$slots.loading",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "loading"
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
              },
              {
                "tag": "QueryState",
                "condition": "!isLoading && loadError",
                "conditional": true
              },
              {
                "tag": "QueryState",
                "condition": "!isLoading && !filtered.length && !hasMore",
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
              },
              {
                "tag": "QueryState",
                "class": "sgo-select__retry",
                "condition": "!loadError && hasMore && loadMoreError && !isLoading",
                "conditional": true
              }
            ]
          },
          {
            "tag": "div",
            "class": "sgo-select__footer",
            "condition": "$slots.footer",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "footer"
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## select/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from 'sgo-ui'
const city = ref<string | null>(null)
const options = [
  { label: '上海', value: 'sh' },
  { label: '深圳', value: 'sz' },
  { label: '杭州', value: 'hz' }
]
</script>
<template>
  <SgoSelect v-model="city" :options="options" aria-label="城市" />
</template>
```
## select/Appointment
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from 'sgo-ui'
const selected = ref<string | null>(null)
const start = 9 * 60
const end = 18 * 60
const step = 30
const options = Array.from({ length: Math.floor((end - start) / step) + 1 }, (_, i) => {
  const minutes = start + i * step
  const value = [Math.floor(minutes / 60), minutes % 60].map(n => String(n).padStart(2, '0')).join(':')
  return { value, label: value, disabled: value === '10:00' }
})
</script>
<template>
  <SgoSelect v-model="selected" :options="options" searchable clearable placeholder="预约时段" aria-label="预约时段" />
  <output>{{ selected ?? '未预约' }}</output>
</template>
```
## select/Collapse
```vue
<script setup lang="ts">
import { SgoSelect } from 'sgo-ui'
const options = ['上海','深圳','杭州','广州'].map(city=>({label:city,value:city}))
</script>

<template>
  <SgoSelect :options="options" multiple :default-value="['上海','深圳','杭州']"
    :collapse-tags="1" show-select-all searchable clearable aria-label="服务城市" />
</template>
```
## select/Disabled
```vue
<script setup lang="ts">
import { SgoSelect } from 'sgo-ui'
const options = ['上海','深圳','杭州','广州'].map(city=>({label:city,value:city}))
</script>

<template>
  <SgoSelect aria-label="禁用的城市选择" :options="options" model-value="上海" disabled />
  <SgoSelect aria-label="已锁定上海的城市多选" :options="options" multiple :model-value="['上海','深圳']" :disabled-keys="['上海']" clearable />
</template>
```
## select/Fields
```vue
<script setup lang="ts">
import { SgoSelect } from 'sgo-ui'
const rows=[{id:0,name:'研发部'},{id:1,name:'设计部'},{id:2,name:'旧部门',archived:true}]
</script>

<template>
  <SgoSelect :options="rows" :field-names="{label:'name',value:'id',disabled:'archived'}" clearable aria-label="部门" />
</template>
```
## select/Label
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from 'sgo-ui'
const people = [
  {id:0,name:'林溪',team:'产品组',code:'P01'},
  {id:1,name:'陈晨',team:'研发组',code:'D02'},
  {id:2,name:'江宁',team:'设计组',code:'U03'}
]
const fields = {value:'id',label:'name',keywords:'code'}
const person = ref<number|null>(0)
function personRow(row:unknown):row is typeof people[number] {
  return !!row && typeof row==='object' && 'code' in row && 'team' in row
}
</script>

<template>
  <SgoSelect v-model="person" :options="people" :field-names="fields" searchable clearable aria-label="负责人">
    <template #option="{option,raw}">
      <span>{{option.label}}</span>
      <small v-if="personRow(raw)">{{raw.team}}</small>
    </template>
    <template #label="{option,raw}">
      <small v-if="personRow(raw)">{{raw.code}}</small>{{option.label}}
    </template>
  </SgoSelect>
</template>
```
## select/Limit
```vue
<script setup lang="ts">
import { SgoSelect } from 'sgo-ui'
const options = [
  {value:0,label:'上海',group:'华东',keywords:'shanghai'},
  {value:1,label:'杭州',group:'华东',keywords:'hangzhou'},
  {value:2,label:'苏州',group:'华东',disabled:true},
  {value:3,label:'深圳',group:'华南',keywords:'shenzhen'},
  {value:4,label:'广州',group:'华南',keywords:'guangzhou'}
]
</script>

<template>
  <SgoSelect multiple :max-count="2" :max-tag-count="1" :options="options" allow-clear aria-label="目的地" />
</template>
```
## select/Long
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from 'sgo-ui'

const department = ref(0)
const partners = ref([1])
const options = [
  { label: '华东区域数字化产品与客户服务中心', value: 0 },
  { label: '跨部门设计规范与开发协作中心', value: 1 },
  { label: '财务部', value: 2 },
]
</script>

<template>
  <SgoSelect v-model="department" aria-label="所属部门" :options="options" :width="190" />
  <SgoSelect v-model="partners" aria-label="协作部门" :options="options" multiple :max-tag-text-length="6" :width="190" />
</template>
```
## select/Multiple
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from 'sgo-ui'
const city = ref<string[]>(['sh','sz','hz'])
const options = [
  { label: '上海', value: 'sh' },
  { label: '深圳', value: 'sz' },
  { label: '杭州', value: 'hz' }
]
</script>
<template>
  <SgoSelect v-model="city" :options="options" multiple aria-label="城市" />
</template>
```
## select/Panel
```vue
<script setup lang="ts">
import { Search } from '@lucide/vue'
import { SgoSelect, SgoInput } from 'sgo-ui'
const options = ['上海','深圳','杭州','广州'].map(city=>({label:city,value:city}))
</script>

<template>
  <SgoSelect :options="options" multiple searchable clearable aria-label="城市">
    <template #search="{query,update}">
      <SgoInput width="100%" clearable aria-label="搜索城市" placeholder="搜索城市"
        :model-value="query" @update:model-value="update">
        <template #prefix><Search/></template>
      </SgoInput>
    </template>
    <template #footer="{selected}"><output>已选 {{ selected.length }} 项</output></template>
  </SgoSelect>
</template>
```
## select/Popup
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoSelect } from 'sgo-ui'

const open = ref(false)
const value = ref('SHA')
const options = [
  { label: '上海', value: 'SHA' },
  { label: '深圳', value: 'SZX' },
  { label: '成都', value: 'CTU' },
]
</script>

<template>
  <SgoButton @pointerdown.stop @mousedown.prevent @click="open = !open">{{ open ? '收起面板' : '展开面板' }}</SgoButton>
  <SgoSelect v-model="value" v-model:open="open" :options="options" :width="144"
    :popup-match-select-width="256" placement="bottomRight" aria-label="出发城市">
    <template #option="{ option }">
      <span>{{ option.label }}</span>
      <span class="code">{{ option.value }}</span>
    </template>
  </SgoSelect>
</template>

<style scoped>
.code { margin-inline-start:auto; color:var(--sgo-color-text-secondary); font-variant-numeric:tabular-nums }
</style>
```
## select/Remote
```vue
<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { SgoSelect, SgoRadioGroup } from 'sgo-ui'
const hosts =
  '林晓 陈雨 方岩 周晴 夏禾 陆琪 温宁 安然 沈星 李静 唐雅 苏晚 许安 叶欣 陈晨 孙悦 赵青 陈果 周宁 方可 刘琳 贺云 陆晓 徐阳 林安 叶宁 周苗 张南 江月 易凡'
    .split(' ')
    .map((label, value) => ({ label, value }))
const host = ref<number | null>(12)
const pageSize = 10
const keyword = ref('')
const results = computed(() => hosts.filter((item) => item.label.includes(keyword.value)))
const visible = ref<typeof hosts>([])
const mode = ref('正常')
const modes = ['正常', '首屏失败', '翻页失败']
const loading = ref(false)
const firstError = ref(false)
const pageError = ref(false)
let failure = ''
let timer: ReturnType<typeof setTimeout>

function request(append: boolean) {
  clearTimeout(timer)
  firstError.value = pageError.value = false
  loading.value = true
  timer = setTimeout(() => {
    if (append && failure === '翻页失败') {
      failure = ''
      pageError.value = true
    } else if (!append && failure === '首屏失败') {
      failure = ''
      firstError.value = true
    } else {
      visible.value = results.value.slice(0, (append ? visible.value.length : 0) + pageSize)
    }
    loading.value = false
  }, 750)
}

function search(q: string) {
  keyword.value = q.trim()
  visible.value = []
  request(false)
}

// 进入示例即请求首屏。切换场景时重新演练，保留已选成员。
watch(mode, value => {
  failure = value
  search('')
}, { immediate: true })
onUnmounted(() => clearTimeout(timer))
</script>
<template>
  <div class="remote">
    <SgoRadioGroup v-model="mode" block variant="button" :options="modes.map(value => ({value,label:value}))" aria-label="模拟请求结果" />
    <SgoSelect
      v-model="host"
      remote
      clearable
      :loading="loading"
      :options="visible"
      :selected-options="hosts.filter((item) => item.value === host)"
      :has-more="visible.length > 0 && visible.length < results.length"
      :load-error="firstError"
      :load-more-error="pageError"
      @retry="search"
      @load-more="request(true)"
      @search="search"
      aria-label="远程选择成员"
    />
  </div>
</template>
<style scoped>
.remote {
  display: grid;
  width: min(16rem, 100%);
  grid-template-columns: minmax(0, 1fr);
  gap: var(--sgo-spacing-md);
}
</style>
```
## select/Search
```vue
<script setup lang="ts">
import { SgoSelect } from 'sgo-ui'
const options = [
  {value:0,label:'上海',group:'华东',keywords:'shanghai'},
  {value:1,label:'杭州',group:'华东',keywords:'hangzhou'},
  {value:2,label:'苏州',group:'华东',disabled:true},
  {value:3,label:'深圳',group:'华南',keywords:'shenzhen'},
  {value:4,label:'广州',group:'华南',keywords:'guangzhou'}
]
</script>

<template>
  <SgoSelect :options="options" show-search allow-clear placeholder="搜索城市或拼音" aria-label="搜索城市" />
</template>
```
## select/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSelect, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref('北京')
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoSelect :size="size" v-model="value" :options="['北京','上海','广州']" aria-label="城市" />
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## select/States
```vue
<script setup lang="ts">
import { SgoSelect } from 'sgo-ui'

</script>

<template>
  <SgoSelect aria-label="正在加载的选项" :options="[]" loading placeholder="选择城市" />
  <SgoSelect aria-label="暂无选项" :options="[]" placeholder="选择部门" />
</template>
```
## select/Tags
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from 'sgo-ui'
const people = [
  {id:0,name:'林溪',team:'产品组',code:'P01'},
  {id:1,name:'陈晨',team:'研发组',code:'D02'},
  {id:2,name:'江宁',team:'设计组',code:'U03'}
]
const fields = {value:'id',label:'name',keywords:'code'}
const members=ref([0,1,2])
</script>

<template>
  <SgoSelect v-model="members" multiple :options="people" :field-names="fields"
    :collapse-tags="1" clearable aria-label="协作成员">
    <template #tag="{option}">@{{option.label}}</template>
    <template #collapse="{options}">另 {{options.length}} 人</template>
  </SgoSelect>
</template>
```
## select/Virtual
```vue
<script setup lang="ts">
import { SgoSelect } from 'sgo-ui'
const options = Array.from({length:10000},(_,i)=>({label:'仓位 '+(i+1),value:i+1}))
</script>
<template>
  <SgoSelect :options="options" :virtual-item-height="36" searchable aria-label="仓位" />
</template>
```
