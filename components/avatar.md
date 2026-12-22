# SgoAvatar · 0.1.0-alpha.5
标识用户和团队，支持文字和图片。商品大图请使用 Image。
## 公开接口
```json
{
  "props": {
    "src": {
      "type": "string | undefined",
      "required": false,
      "description": "头像地址，加载失败时回退到默认插槽。"
    },
    "alt": {
      "type": "string | undefined",
      "required": false,
      "description": "头像代表的身份，旁边已有姓名时可省略。"
    },
    "shape": {
      "type": "\"circle\" | \"square\" | undefined",
      "required": false,
      "description": "外形，默认圆形。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "直径或边长，省略时继承全局尺寸。"
    }
  },
  "events": [
    "error"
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
    "tag": "span",
    "class": "sgo-avatar",
    "children": [
      {
        "tag": "img",
        "condition": "src && !failed",
        "conditional": true
      },
      {
        "tag": "span",
        "bindings": {
          "role": "alt?'img':undefined",
          "aria-label": "alt"
        },
        "conditional": true,
        "children": [
          {
            "tag": "slot"
          }
        ]
      }
    ]
  }
]
```
## avatar/Basic
```vue
<script setup lang="ts">
import { SgoAvatar } from 'sgo-ui'
</script>
<template>
  <SgoAvatar alt="林清">林</SgoAvatar>
  <SgoAvatar shape="square" alt="设计组">设</SgoAvatar>
</template>
```
## avatar/Photo
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoAvatar, SgoSwitch } from 'sgo-ui'
const missing=ref(false)
const logo='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#d96538"/><path d="M6 28L16 15L23 23L35 10" stroke="white" stroke-width="4" fill="none"/></svg>')
</script>
<template>
  <SgoAvatar :src="missing?'data:image/png;base64,AA==':logo" alt="工作室" size="large">工</SgoAvatar>
  <SgoSwitch v-model="missing">模拟图片失效</SgoSwitch>
</template>
```
