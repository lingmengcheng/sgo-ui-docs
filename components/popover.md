# SgoPopover · 0.1.0-alpha.5
点击查看可交互的补充内容，短文本说明用 Tooltip。
## 公开接口
```json
{
  "props": {
    "label": {
      "type": "string",
      "required": true,
      "description": "触发按钮名称。"
    },
    "title": {
      "type": "string | undefined",
      "required": false,
      "description": "浮层标题，省略时以按钮名称标识。"
    },
    "placement": {
      "type": "SgoPlacement | undefined",
      "required": false,
      "description": "首选展开方向，空间不足时自动翻转。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止打开，省略时继承全局配置。"
    },
    "open": {
      "type": "boolean | undefined",
      "required": false,
      "description": "展开状态，支持 v-model:open。"
    }
  },
  "events": [
    "update:open"
  ],
  "slots": [
    "default",
    "heading"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "span",
    "class": "sgo-popover",
    "children": [
      {
        "tag": "SgoButton",
        "aria-haspopup": "dialog",
        "bindings": {
          "disabled": "control.disabled",
          "aria-expanded": "open",
          "aria-controls": "open?id:undefined"
        }
      },
      {
        "tag": "span",
        "role": "dialog",
        "tabindex": "-1",
        "class": "sgo-popover__panel",
        "bindings": {
          "aria-label": "title||label"
        },
        "condition": "open && !control.disabled",
        "conditional": true,
        "children": [
          {
            "tag": "strong",
            "condition": "title",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "heading"
              }
            ]
          },
          {
            "tag": "slot"
          }
        ]
      }
    ]
  }
]
```
## popover/Basic
```vue
<script setup lang="ts">
import { SgoPopover } from 'sgo-ui'
</script>
<template><SgoPopover label="查看负责人" title="林清">设计组 · 产品设计师</SgoPopover></template>
```
## popover/Control
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoPopover, SgoButton } from 'sgo-ui'
const open=ref(false)
</script>
<template>
  <SgoPopover label="同步说明" placement="top" v-model:open="open" v-slot="{close}">
    每小时同步一次。<SgoButton variant="link" @click="close">知道了</SgoButton>
  </SgoPopover>
  <output>{{ open?'已展开':'已收起' }}</output>
</template>
```
