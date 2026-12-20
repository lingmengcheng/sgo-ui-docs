# SgoSpaceCompact · 0.1.0-alpha.5
将相邻的输入、选择和命令控件拼接为紧凑组合。
## 公开接口
```json
{
  "props": {
    "color": {
      "type": "\"default\" | \"primary\" | \"danger\" | \"blue\" | \"purple\" | \"cyan\" | \"green\" | \"magenta\" | \"pink\" | \"red\" | \"orange\" | \"yellow\" | \"volcano\" | \"geekblue\" | \"lime\" | \"gold\" | undefined",
      "required": false,
      "description": "共享预设色，子按钮可独立覆盖。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "variant": {
      "type": "SgoButtonVariant | undefined",
      "required": false,
      "description": "工具栏用 text，行内命令用 link。默认 outlined。"
    },
    "vertical": {
      "type": "boolean | undefined",
      "required": false,
      "description": "改为纵向排列。"
    },
    "orientation": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "纵向或横向连接控件，显式设置时优先于 vertical。"
    },
    "block": {
      "type": "boolean | undefined",
      "required": false,
      "description": "占满可用宽度，字段优先分配剩余空间。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止操作，省略时继承上层禁用状态。"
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
    "role": "group",
    "class": "sgo-space-compact",
    "children": [
      {
        "tag": "slot"
      }
    ]
  }
]
```
## space/Compact
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSpace, SgoSpaceCompact, SgoInput, SgoButton } from 'sgo-ui'
const query=ref('')
const projects=['品牌升级','新品发布','品牌手册']
const results=ref(projects)
function search(){ results.value=projects.filter(name=>name.includes(query.value.trim())) }
</script>
<template>
  <SgoSpace orientation="vertical" block>
    <SgoSpaceCompact block aria-label="搜索项目">
      <SgoInput v-model="query" aria-label="项目名称" placeholder="输入品牌试试" @keydown.enter="search" />
      <SgoButton type="primary" @click="search">搜索</SgoButton>
    </SgoSpaceCompact>
    <output>{{ results.join('、') || '没有匹配项目' }}</output>
  </SgoSpace>
</template>
```
## space/Custom
```vue
<script setup lang="ts">
import { SgoSpaceCompact, SgoButton } from 'sgo-ui'

</script>

<template>
  <SgoSpaceCompact color="geekblue" variant="solid" style="--sgo-button-border-radius:10px" aria-label="文档操作">
    <SgoButton>编辑</SgoButton>
    <SgoButton>复制</SgoButton>
    <SgoButton variant="solid" color="danger">删除</SgoButton>
  </SgoSpaceCompact>
</template>
```
## space/GroupSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSpaceCompact, SgoButton, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoSpaceCompact :size="size" aria-label="编辑操作"><SgoButton>复制</SgoButton><SgoButton>粘贴</SgoButton></SgoSpaceCompact>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## space/Horizontal
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckbox, SgoSpaceCompact, SgoButton } from 'sgo-ui'
const locked = ref(false)
const page = ref(1)
</script>

<template>
  <SgoCheckbox v-model="locked">禁用整组</SgoCheckbox>
  <SgoSpaceCompact color="primary" :disabled="locked" aria-label="分页">
    <SgoButton :disabled="page === 1" @click="page--">上一页</SgoButton>
    <SgoButton @click="page++">下一页</SgoButton>
  </SgoSpaceCompact>
  <output>第 {{ page }} 页</output>
</template>
```
## space/Vertical
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSpaceCompact, SgoButton } from 'sgo-ui'
const zoom = ref(1)
</script>

<template>
  <SgoSpaceCompact vertical aria-label="缩放"><SgoButton @click="zoom++">放大</SgoButton><SgoButton :disabled="zoom === 1" @click="zoom--">缩小</SgoButton></SgoSpaceCompact>
  <output>{{ zoom }} 倍</output>
</template>
```
