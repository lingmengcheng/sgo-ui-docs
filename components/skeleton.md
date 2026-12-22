# SgoSkeleton · 0.1.0-alpha.5
首屏等待时预留内容位置。刷新已挂载内容时使用 Loading。
## 公开接口
```json
{
  "props": {
    "loading": {
      "type": "boolean | undefined",
      "required": false,
      "description": "首次等待时显示占位，关闭后挂载正文，默认开启。"
    },
    "delay": {
      "type": "number | undefined",
      "required": false,
      "description": "显示前的延迟毫秒数，继承提供器。等待时预留空间。"
    },
    "rows": {
      "type": "number | undefined",
      "required": false,
      "description": "正文占位行数，取整并限制在 0 到 20。"
    },
    "title": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否显示标题占位，默认开启。"
    },
    "avatar": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否预留头像位置。"
    },
    "active": {
      "type": "boolean | undefined",
      "required": false,
      "description": "默认开启扫光动画，设为 false 或系统偏好减少动态效果时静止。"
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
    "tag": "div",
    "class": "sgo-skeleton",
    "role": "status",
    "bindings": {
      "aria-label": "locale.loading || zhCN.loading"
    },
    "condition": "loading",
    "conditional": true,
    "children": [
      {
        "tag": "i",
        "aria-hidden": "true",
        "condition": "avatar",
        "conditional": true
      },
      {
        "tag": "div",
        "aria-hidden": "true",
        "children": [
          {
            "tag": "b",
            "condition": "title",
            "conditional": true
          },
          {
            "tag": "span"
          }
        ]
      }
    ]
  },
  {
    "tag": "slot",
    "conditional": true
  }
]
```
## skeleton/Basic
```vue
<script setup lang="ts">
import { SgoSkeleton } from 'sgo-ui'
</script>
<template><SgoSkeleton :rows="2" /></template>
```
## skeleton/Profile
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSkeleton, SgoSwitch, SgoAvatar } from 'sgo-ui'
const pending=ref(true)
const active=ref(true)
</script>
<template>
  <SgoSwitch v-model="pending">加载中</SgoSwitch>
  <SgoSwitch v-model="active" :disabled="!pending">扫光动画</SgoSwitch>
  <SgoSkeleton avatar :active="active" :loading="pending" :title="false" :rows="2">
    <SgoAvatar>周</SgoAvatar> 周岚 · 产品设计
  </SgoSkeleton>
</template>
```
