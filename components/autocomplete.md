# SgoAutocomplete · 0.1.0-alpha.5
为自由输入提供可选建议。
## 公开接口
```json
{
  "props": {
    "defaultValue": {
      "type": "string | undefined",
      "required": false,
      "description": "初始选择或输入内容，仅在初始化且未提供模型值时使用。"
    },
    "options": {
      "type": "readonly Item[] | undefined",
      "required": false,
      "description": "本地候选，可传字符串或对象数组。"
    },
    "fetchSuggestions": {
      "type": "((query: string, signal: AbortSignal) => readonly Item[] | Promise<readonly Item[]>) | undefined",
      "required": false,
      "description": "自定义查询。新查询、外部改值、关闭、禁用、只读和卸载均中止旧信号。"
    },
    "valueKey": {
      "type": "string | undefined",
      "required": false,
      "description": "对象写入输入框的字段。"
    },
    "debounce": {
      "type": "number | undefined",
      "required": false,
      "description": "远程查询防抖毫秒数。"
    },
    "triggerOnFocus": {
      "type": "boolean | undefined",
      "required": false,
      "description": "获得焦点时显示建议。"
    },
    "highlightFirstItem": {
      "type": "boolean | undefined",
      "required": false,
      "description": "自动高亮首个可用项。"
    },
    "minLength": {
      "type": "number | undefined",
      "required": false,
      "description": "最少查询字符数。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "控件宽度，数字按像素处理。"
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
      "description": "继承全局尺寸。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止输入和选择。"
    },
    "allowClear": {
      "type": "boolean | undefined",
      "required": false,
      "description": "有值时允许清空输入并重置建议。"
    },
    "readonly": {
      "type": "boolean | undefined",
      "required": false,
      "description": "只读时不显示建议。"
    },
    "modelValue": {
      "type": "string | undefined",
      "required": false,
      "description": "允许输入任意字符串。"
    }
  },
  "events": [
    "error",
    "select",
    "update:modelValue",
    "visible-change"
  ],
  "slots": [
    "default",
    "empty",
    "error",
    "prefix",
    "suffix"
  ],
  "members": [
    "close",
    "focus",
    "refresh"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-autocomplete",
    "children": [
      {
        "tag": "SgoInput",
        "role": "combobox",
        "aria-autocomplete": "list",
        "bindings": {
          "disabled": "control.disabled",
          "aria-expanded": "show",
          "aria-controls": "show ? id : undefined",
          "aria-activedescendant": "active >= 0 ? id + '-' + active : undefined"
        },
        "children": [
          {
            "tag": "template",
            "condition": "$slots.prefix",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "prefix"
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
          }
        ]
      },
      {
        "tag": "div",
        "class": "suggestions sgo-scroll-area",
        "role": "presentation",
        "condition": "show",
        "conditional": true,
        "children": [
          {
            "tag": "QueryState",
            "condition": "busy",
            "conditional": true
          },
          {
            "tag": "QueryState",
            "condition": "failed",
            "conditional": true,
            "children": [
              {
                "tag": "template",
                "condition": "$slots.error",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "error"
                  }
                ]
              }
            ]
          },
          {
            "tag": "QueryState",
            "condition": "!items.length",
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
            "tag": "div",
            "role": "listbox",
            "bindings": {
              "aria-busy": "busy"
            },
            "children": [
              {
                "tag": "div",
                "role": "option",
                "bindings": {
                  "aria-selected": "i === active",
                  "aria-disabled": "disabled(item)"
                },
                "children": [
                  {
                    "tag": "slot"
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## autocomplete/Basic
```vue
<script setup lang="ts">
import { SgoAutocomplete } from 'sgo-ui'
import { ref } from 'vue'
const word = ref('')
</script>
<template>
  <SgoAutocomplete
    v-model="word"
    :options="['南京', '南昌', '南宁', '杭州']"
    allow-clear
    placeholder="输入城市"
    aria-label="城市"
  />
</template>
```
## autocomplete/Custom
```vue
<script setup lang="ts">
import { SgoAutocomplete } from 'sgo-ui'
const people = [
  { name: '林溪', team: '设计' },
  { name: '陈晨', team: '研发' },
  { name: '王晓', team: '已停用', disabled: true },
]
</script>
<template>
  <SgoAutocomplete
    :options="people"
    value-key="name"
    placeholder="查找成员"
    aria-label="成员"
    highlight-first-item
  >
    <template #default="{ item, label }">
      {{ label }}
      <span v-if="typeof item !== 'string'" class="team">{{ item.team }}</span>
    </template>
  </SgoAutocomplete>
</template>
<style scoped>
.team {
  margin-inline-start:auto;
  padding-inline-start:1rem;
  font-size:var(--sgo-caption-font-size);
  color:var(--sgo-color-text-secondary);
  white-space:nowrap;
}
</style>
```
## autocomplete/Remote
```vue
<script setup lang="ts">
import { SgoAutocomplete } from 'sgo-ui'
let failOnce = true
async function find(query: string, signal: AbortSignal) {
  await new Promise((resolve) => setTimeout(resolve, 400))
  signal.throwIfAborted()
  if (failOnce) {
    failOnce = false
    throw new Error('模拟网络错误')
  }
  return ['界面设计', '春季文档整理', '功能测试'].filter((item) => item.includes(query))
}
</script>
<template>
  <SgoAutocomplete
    :fetch-suggestions="find"
    :debounce="250"
    placeholder="输入项目名称"
    aria-label="项目名称"
    allow-clear
  />
</template>
```
