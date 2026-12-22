# SgoPopconfirm · 0.1.0-alpha.5
确认可恢复的局部操作，高风险操作用 Dialog。
## 公开接口
```json
{
  "props": {
    "label": {
      "type": "string",
      "required": true,
      "description": "操作入口名称。"
    },
    "title": {
      "type": "string",
      "required": true,
      "description": "说明要确认的操作。"
    },
    "confirmText": {
      "type": "string | undefined",
      "required": false,
      "description": "确认按钮文字，默认使用语言包。"
    },
    "cancelText": {
      "type": "string | undefined",
      "required": false,
      "description": "取消按钮文字，默认使用语言包。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止打开，未指定时继承全局配置。"
    }
  },
  "events": [
    "cancel",
    "confirm"
  ],
  "slots": [
    "default"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "SgoPopover",
    "class": "sgo-popconfirm",
    "bindings": {
      "disabled": "disabled"
    },
    "children": [
      {
        "tag": "template",
        "children": [
          {
            "tag": "span",
            "class": "question",
            "children": [
              {
                "tag": "StatusIcon"
              }
            ]
          }
        ]
      },
      {
        "tag": "template",
        "children": [
          {
            "tag": "slot"
          },
          {
            "tag": "span",
            "class": "actions",
            "children": [
              {
                "tag": "SgoButton",
                "bindings": {
                  "disabled": "disabled"
                }
              },
              {
                "tag": "SgoButton",
                "bindings": {
                  "disabled": "disabled"
                }
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## popconfirm/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoPopconfirm } from 'sgo-ui'
const pinned=ref(true)
</script>
<template>
  <SgoPopconfirm :label="pinned?'取消置顶':'置顶'" :title="pinned?'取消置顶这条消息？':'置顶这条消息？'" @confirm="pinned=!pinned"/>
</template>
```
## popconfirm/Archive
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoPopconfirm } from 'sgo-ui'
const archived=ref(false)
</script>
<template>
  <SgoPopconfirm label="归档" title="归档本次会议？" confirm-text="移入归档" :disabled="archived" @confirm="archived=true">可在归档列表恢复。</SgoPopconfirm>
  <output>{{archived?'已归档':'进行中'}}</output>
</template>
```
