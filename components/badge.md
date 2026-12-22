# SgoBadge · 0.1.0-alpha.5
提示未读数量或更新状态。分类说明请使用 Tag。
## 公开接口
```json
{
  "props": {
    "count": {
      "type": "number | undefined",
      "required": false,
      "description": "非负整数数量，省略时仅展示默认插槽。"
    },
    "showZero": {
      "type": "boolean | undefined",
      "required": false,
      "description": "数量为零时也展示。"
    },
    "max": {
      "type": "number | undefined",
      "required": false,
      "description": "数量显示上限，超过后以加号表示，默认 99。"
    },
    "dot": {
      "type": "boolean | undefined",
      "required": false,
      "description": "只显示提示点，忽略数量，请通过 label 说明含义。"
    },
    "label": {
      "type": "string | undefined",
      "required": false,
      "description": "提示点含义或含完整数量的读屏说明。"
    }
  },
  "events": [],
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
    "tag": "span",
    "class": "sgo-badge",
    "children": [
      {
        "tag": "slot"
      },
      {
        "tag": "span",
        "class": "sgo-badge__mark",
        "bindings": {
          "role": "label||!dot?'img':undefined",
          "aria-label": "label ?? (dot?undefined:String(count))"
        },
        "condition": "visible",
        "conditional": true,
        "children": [
          {
            "tag": "span",
            "aria-hidden": "true",
            "condition": "!dot",
            "conditional": true
          }
        ]
      }
    ]
  }
]
```
## badge/Basic
```vue
<script setup lang="ts">
import { SgoBadge, SgoAvatar } from 'sgo-ui'
</script>
<template>
  <SgoBadge :count="6" label="6 条未读消息"><SgoAvatar alt="陈星">陈</SgoAvatar></SgoBadge>
  <SgoBadge dot label="有更新">公告</SgoBadge>
</template>
```
## badge/Limits
```vue
<script setup lang="ts">
import { SgoBadge } from 'sgo-ui'
</script>
<template>
  待审 <SgoBadge :count="0" show-zero/>
  已读 <SgoBadge :count="128" :max="99"/>
</template>
```
