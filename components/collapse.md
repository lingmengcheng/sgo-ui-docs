# SgoCollapse · 0.1.0-alpha.5
折叠面板用于逐项查看详情。
## 公开接口
```json
{
  "props": {
    "defaultActiveKey": {
      "type": "string | number | (string | number)[] | undefined",
      "required": false,
      "description": "未绑定模型时的初始值，仅初始化时读取。后续变更请使用 v-model。"
    },
    "items": {
      "type": "readonly CollapseItem[]",
      "required": true,
      "description": "按显示顺序传入面板项。"
    },
    "accordion": {
      "type": "boolean | undefined",
      "required": false,
      "description": "同时最多展开一项，允许全部收起。"
    },
    "bordered": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否显示外框，默认显示。"
    },
    "ghost": {
      "type": "boolean | undefined",
      "required": false,
      "description": "透明面板，隐藏背景、外框和分隔线。"
    },
    "expandIconPlacement": {
      "type": "\"start\" | \"end\" | undefined",
      "required": false,
      "description": "展开图标的位置，默认位于标题前。"
    },
    "collapsible": {
      "type": "\"disabled\" | \"icon\" | \"header\" | undefined",
      "required": false,
      "description": "默认整行响应，可限制为标题、图标或禁止切换。"
    },
    "destroyOnHidden": {
      "type": "boolean | undefined",
      "required": false,
      "description": "收起时卸载正文，重新打开会重置内部状态。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "标题及正文尺寸，默认继承全局配置。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止切换所有标题，省略时继承全局配置。"
    },
    "modelValue": {
      "type": "(string | number)[] | undefined",
      "required": false,
      "description": "展开的键数组，空数组表示全部收起。手风琴只读取首个键。"
    }
  },
  "events": [
    "change",
    "update:modelValue"
  ],
  "slots": [
    "title",
    "expandIcon",
    "content"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-collapse",
    "children": [
      {
        "tag": "div",
        "class": "section",
        "children": [
          {
            "tag": "h3",
            "children": [
              {
                "tag": "span",
                "condition": "(item.collapsible ?? collapsible) === 'icon'",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "title"
                  }
                ]
              },
              {
                "tag": "button",
                "bindings": {
                  "aria-expanded": "active.has(item.key)",
                  "aria-controls": "id + '-body-' + i",
                  "disabled": "disabled(item)",
                  "aria-labelledby": "(item.collapsible ?? collapsible) === 'icon' ? id + '-label-' + i : undefined"
                },
                "children": [
                  {
                    "tag": "span",
                    "class": "icon",
                    "aria-hidden": "true",
                    "children": [
                      {
                        "tag": "slot",
                        "name": "expandIcon",
                        "children": [
                          {
                            "tag": "ChevronRight"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "tag": "span",
                    "condition": "(item.collapsible ?? collapsible) !== 'icon'",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "title"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "tag": "div",
            "role": "group",
            "class": "body",
            "bindings": {
              "aria-labelledby": "id + '-title-' + i"
            },
            "condition": "active.has(item.key)",
            "children": [
              {
                "tag": "slot",
                "name": "content",
                "condition": "!destroyOnHidden || active.has(item.key)",
                "conditional": true
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## collapse/Basic
```vue
<script setup lang="ts">
import { SgoCollapse } from 'sgo-ui'
const items = [
  { key: 0, title: '配送时间', content: '工作日 16 点前付款的订单当天发货。' },
  { key: 1, title: '退换货政策', content: '签收后七天内可在订单详情申请退换货。' },
]
</script>
<template>
  <SgoCollapse :items="items" />
</template>
```
## collapse/Accordion
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCollapse } from 'sgo-ui'
const keys = ref<(string | number)[]>([0])
const items = [
  { key: 0, title: '配送时间', content: '工作日 16 点前付款的订单当天发货。' },
  { key: 1, title: '退换货政策', content: '签收后七天内可在订单详情申请退换货。' },
  { key: 2, title: '海外配送（暂未开放）', disabled: true },
]
</script>
<template>
  <SgoCollapse v-model="keys" :items="items" accordion />
  <output>展开键 {{ keys }}</output>
</template>
```
## collapse/Custom
```vue
<script setup lang="ts">
import { SgoCollapse, SgoInput } from 'sgo-ui'
</script>
<template>
  <SgoCollapse :items="[{ key: 'note', title: '订单备注' }]" :bordered="false">
    <template #title="{ item }">{{ item.title }}（选填）</template>
    <template #content><SgoInput aria-label="订单备注" placeholder="填写配送要求" /></template>
  </SgoCollapse>
</template>
```
## collapse/Details
```vue
<script setup lang="ts">
import { SgoCollapse, SgoInput } from 'sgo-ui'
</script>
<template>
  <SgoCollapse ghost collapsible="icon" expand-icon-placement="end" destroy-on-hidden
    :items="[{ key: 'note', title: '临时备注' }]">
    <template #content><SgoInput aria-label="临时备注" placeholder="收起后清空" /></template>
  </SgoCollapse>
</template>
```
## collapse/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCollapse, SgoSpaceCompact, SgoButton, type SgoSize } from 'sgo-ui'
const size = ref<SgoSize>('medium')
const items = [
  { key: 0, title: '配送时间', content: '工作日 16 点前付款的订单当天发货。' },
  { key: 1, title: '退换货政策', content: '签收后七天内可在订单详情申请退换货。' },
]
</script>
<template>
  <SgoSpaceCompact>
    <SgoButton variant="outlined" v-for="s in (['small','medium','large'] as const)" :key="s"
      :aria-pressed="size === s" :color="size === s ? 'primary' : 'default'"
      @click="size = s">{{ { small: '小号', medium: '中号', large: '大号' }[s] }}</SgoButton>
  </SgoSpaceCompact>
  <SgoCollapse :size="size" :items="items" />
</template>
```
