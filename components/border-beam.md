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
    "startAngle": {
      "type": "number | undefined",
      "required": false,
      "description": "高亮中心的起始角度，顶部为 0 度，顺时针增加。"
    },
    "reverse": {
      "type": "boolean | undefined",
      "required": false,
      "description": "逆时针绕行，默认顺时针。"
    },
    "length": {
      "type": "number | undefined",
      "required": false,
      "description": "光带覆盖的角度，限制在 1 到 360 度。"
    },
    "thickness": {
      "type": "number | undefined",
      "required": false,
      "description": "光带厚度，单位 px，最小为 1。"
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
## border-beam/Motion
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoBorderBeam, SgoButton } from 'sgo-ui'

const duration = ref(4000)
const startAngle = ref(90)
const reverse = ref(false)
</script>

<template>
  <div class="controls">
    <SgoBorderBeam :duration="duration" :start-angle="startAngle" :reverse="reverse"
      :thickness="3" :length="70" style="padding: 20px">
      正在同步项目资料
    </SgoBorderBeam>
    <label>每圈 {{ duration }} 毫秒
      <input v-model.number="duration" type="range" min="0" max="8000" step="500" />
    </label>
    <label>起点 {{ startAngle }}°
      <input v-model.number="startAngle" type="range" min="0" max="360" step="15" />
    </label>
    <SgoButton @click="reverse = !reverse">{{ reverse ? '切换为顺时针' : '切换为逆时针' }}</SgoButton>
  </div>
</template>

<style scoped>
.controls{display:grid;gap:var(--sgo-spacing-lg);width:min(100%,24rem)}
label{display:grid;gap:var(--sgo-spacing-xs)}
input{accent-color:var(--sgo-color-primary);width:100%;margin:0}
</style>
```
