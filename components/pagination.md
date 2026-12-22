# SgoPagination · 0.1.0-alpha.5
按页浏览结果集，筛选条件变化时由调用方重置页码。
## 公开接口
```json
{
  "props": {
    "total": {
      "type": "number",
      "required": true,
      "description": "数据总数，用于计算页数。"
    },
    "pageSizes": {
      "type": "readonly number[] | undefined",
      "required": false,
      "description": "每页条数选择器的候选值。"
    },
    "pageSizeOptions": {
      "type": "readonly number[] | undefined",
      "required": false,
      "description": "每页条数候选值，优先于 pageSizes。"
    },
    "showLessItems": {
      "type": "boolean | undefined",
      "required": false,
      "description": "缩短页码栏，省略号每次跳转三页。"
    },
    "showQuickJumper": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示页码输入框，优先于 showJumper。"
    },
    "pagerCount": {
      "type": "number | undefined",
      "required": false,
      "description": "页码栏显示的页码数量。"
    },
    "simple": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用简化外观。"
    },
    "showTotal": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示记录总数。"
    },
    "showSizeChanger": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许用户修改每页条数。"
    },
    "showJumper": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提供输入页码跳转的入口。"
    },
    "hideOnSinglePage": {
      "type": "boolean | undefined",
      "required": false,
      "description": "只有一页时隐藏分页器。"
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
    "modelValue": {
      "type": "number | undefined",
      "required": false,
      "description": "当前页码，从 1 开始。"
    },
    "pageSize": {
      "type": "number | undefined",
      "required": false,
      "description": "每页条数，默认 10。"
    }
  },
  "events": [
    "change",
    "sizeChange",
    "update:modelValue",
    "update:pageSize"
  ],
  "slots": [
    "next",
    "prev",
    "total"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "nav",
    "class": "sgo-pagination",
    "bindings": {
      "aria-label": "labels.label"
    },
    "condition": "!hideOnSinglePage || count > 1",
    "conditional": true,
    "children": [
      {
        "tag": "span",
        "condition": "showTotal",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "total"
          }
        ]
      },
      {
        "tag": "SgoSelect",
        "bindings": {
          "aria-label": "labels.size.replace('{n}', '').trim()",
          "disabled": "control.disabled"
        },
        "condition": "showSizeChanger",
        "conditional": true
      },
      {
        "tag": "div",
        "class": "sgo-pagination__pages",
        "children": [
          {
            "tag": "button",
            "bindings": {
              "aria-label": "$slots.prev ? undefined : labels.prev",
              "disabled": "control.disabled || current === 1"
            },
            "children": [
              {
                "tag": "slot",
                "name": "prev",
                "children": [
                  {
                    "tag": "ChevronLeft"
                  }
                ]
              }
            ]
          },
          {
            "tag": "span",
            "class": "summary",
            "condition": "!simple",
            "conditional": true
          },
          {
            "tag": "span",
            "condition": "simple",
            "conditional": true
          },
          {
            "tag": "template",
            "conditional": true,
            "children": [
              {
                "tag": "template",
                "children": [
                  {
                    "tag": "button",
                    "class": "jump",
                    "bindings": {
                      "disabled": "control.disabled",
                      "aria-label": "labels.page.replace('{n}', String(jumpTarget(n)))"
                    },
                    "condition": "n < 0",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "span",
                        "aria-hidden": "true"
                      },
                      {
                        "tag": "span",
                        "aria-hidden": "true"
                      }
                    ]
                  },
                  {
                    "tag": "SgoButton",
                    "class": "page-number",
                    "bindings": {
                      "disabled": "control.disabled",
                      "aria-label": "labels.page.replace('{n}', String(n))",
                      "aria-current": "n === current ? 'page' : undefined"
                    },
                    "conditional": true
                  }
                ]
              }
            ]
          },
          {
            "tag": "button",
            "bindings": {
              "aria-label": "$slots.next ? undefined : labels.next",
              "disabled": "control.disabled || current === count"
            },
            "children": [
              {
                "tag": "slot",
                "name": "next",
                "children": [
                  {
                    "tag": "ChevronRight"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "tag": "label",
        "condition": "showQuickJumper ?? showJumper",
        "conditional": true,
        "children": [
          {
            "tag": "SgoInputNumber",
            "bindings": {
              "aria-label": "labels.jump",
              "disabled": "control.disabled"
            }
          }
        ]
      }
    ]
  }
]
```
## pagination/PageBasic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoPagination } from 'sgo-ui'
const page = ref(1)
</script>

<template>
  <SgoPagination v-model="page" :total="68" />
</template>
```
## pagination/PageBound
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoPagination, SgoSwitch } from 'sgo-ui'
const few = ref(false)
const locked = ref(false)
const page = ref(8)
</script>

<template>
  <SgoSwitch v-model="few">只剩 12 条</SgoSwitch>
  <SgoSwitch v-model="locked">禁用分页</SgoSwitch>
  <SgoPagination v-model="page" :disabled="locked" :total="few ? 12 : 85" show-total />
</template>
```
## pagination/PageFull
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoPagination } from 'sgo-ui'
const page = ref(3)
const limit = ref(10)
</script>

<template>
  <div class="stack">
    <output>第 {{ (page - 1) * limit + 1 }} 至 {{ Math.min(page * limit, 238) }} 条记录</output>
    <SgoPagination
      v-model="page"
      v-model:page-size="limit"
      :total="238"
      show-total
      show-size-changer
      show-quick-jumper
      show-less-items
      :page-size-options="[10, 20, 50]"
    />
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
</style>
```
## pagination/PageShort
```vue
<script setup lang="ts">
import { SgoPagination } from 'sgo-ui'
</script>

<template>
  <SgoPagination :total="210" simple>
    <template #prev>上页</template><template #next>下页</template>
  </SgoPagination>
</template>
```
