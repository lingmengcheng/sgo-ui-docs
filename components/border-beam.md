# SgoBorderBeam · 0.1.0-alpha.5
为内容叠加可见水印，访问权限仍由业务系统控制。
## 公开接口
```json
{
  "props": {
    "color": {
      "type": "string | undefined",
      "required": false,
      "description": "流光颜色，默认跟随主题主色。"
    },
    "duration": {
      "type": "number | undefined",
      "required": false,
      "description": "绕行一周的毫秒数，非正数时静止。"
    },
    "paused": {
      "type": "boolean | undefined",
      "required": false,
      "description": "暂停在当前位置。"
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
    "class": "sgo-border-beam",
    "children": [
      {
        "tag": "slot"
      }
    ]
  }
]
```
## border-beam/Basic
```vue
<script setup lang="ts">
import { SgoBorderBeam } from 'sgo-ui'
</script>
<template>
  <SgoBorderBeam style="padding: 16px">本周精选 · 设计系统更新</SgoBorderBeam>
</template>
```
## border-beam/Interactive
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoBorderBeam, SgoButton } from 'sgo-ui'
const paused = ref(false)
</script>
<template>
  <SgoBorderBeam :paused="paused" :duration="2400" style="padding: 12px">
    <SgoButton @click="paused = !paused">{{ paused ? '继续流光' : '暂停流光' }}</SgoButton>
  </SgoBorderBeam>
</template>
```
