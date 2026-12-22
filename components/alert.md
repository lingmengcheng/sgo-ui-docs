# SgoAlert · 0.1.0-alpha.5
在当前区域持续展示提示，短暂操作反馈用 Message。
## 公开接口
```json
{
  "props": {
    "type": {
      "type": "\"info\" | \"warning\" | \"success\" | \"error\" | undefined",
      "required": false,
      "description": "展示状态，错误使用危险色。"
    },
    "title": {
      "type": "string",
      "required": true,
      "description": "简要说明当前情况及下一步。"
    },
    "closable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否允许用户关闭提示。"
    }
  },
  "events": [
    "close"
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
    "tag": "Transition",
    "name": "alert",
    "children": [
      {
        "tag": "div",
        "class": "sgo-alert",
        "bindings": {
          "role": "type==='error'?'alert':'status'"
        },
        "condition": "visible",
        "conditional": true,
        "children": [
          {
            "tag": "StatusIcon"
          },
          {
            "tag": "div",
            "children": [
              {
                "tag": "strong"
              },
              {
                "tag": "div",
                "condition": "$slots.default",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot"
                  }
                ]
              }
            ]
          },
          {
            "tag": "SgoButton",
            "bindings": {
              "aria-label": "locale.close||zhCN.close"
            },
            "condition": "closable",
            "conditional": true,
            "children": [
              {
                "tag": "X"
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## alert/Basic
```vue
<script setup lang="ts">
import { SgoAlert } from 'sgo-ui'
</script>
<template><SgoAlert title="正在同步记录">同步完成后列表将自动更新。</SgoAlert></template>
```
## alert/Close
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoAlert, SgoButton } from 'sgo-ui'
const visible=ref(true)
</script>
<template>
  <SgoAlert v-if="visible" type="warning" title="草稿将在七天后过期" closable @close="visible=false"/>
  <SgoButton v-else @click="visible=true">重新显示提醒</SgoButton>
</template>
```
