# SgoCol · 0.1.0-alpha.5
在 SgoRow 内配置列宽、偏移和响应式布局。
## 公开接口
```json
{
  "props": {
    "tag": {
      "type": "string | undefined",
      "required": false,
      "description": "渲染的原生容器标签。"
    },
    "flex": {
      "type": "string | number | undefined",
      "required": false,
      "description": "直接指定弹性伸缩规则。"
    },
    "span": {
      "type": "number | undefined",
      "required": false,
      "description": "占用的栅格列数，按 24 列布局计算。"
    },
    "offset": {
      "type": "number | undefined",
      "required": false,
      "description": "相对基准位置的偏移量。"
    },
    "order": {
      "type": "number | undefined",
      "required": false,
      "description": "控制视觉排列次序，不改变 DOM 顺序。"
    },
    "xs": {
      "type": "GridColumn | undefined",
      "required": false,
      "description": "最小屏幕下的列布局。"
    },
    "sm": {
      "type": "GridColumn | undefined",
      "required": false,
      "description": "小屏断点下的列布局。"
    },
    "md": {
      "type": "GridColumn | undefined",
      "required": false,
      "description": "中等屏幕断点下的列布局。"
    },
    "lg": {
      "type": "GridColumn | undefined",
      "required": false,
      "description": "大屏断点下的列布局。"
    },
    "xl": {
      "type": "GridColumn | undefined",
      "required": false,
      "description": "超大屏断点下的列布局。"
    },
    "xxl": {
      "type": "GridColumn | undefined",
      "required": false,
      "description": "最大断点下的列布局。"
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
    "tag": "component",
    "class": "sgo-col",
    "is": "tag || 'div'",
    "children": [
      {
        "tag": "slot"
      }
    ]
  }
]
```
## col/GridBasic
```vue
<script setup lang="ts">
import { SgoRow, SgoCol } from 'sgo-ui'
</script>

<template>
  <div class="examples">
    <SgoRow>
      <SgoCol :span="24"><div class="cell">24</div></SgoCol>
    </SgoRow>
    <SgoRow>
      <SgoCol :span="12"><div class="cell">12</div></SgoCol>
      <SgoCol :span="12"><div class="cell">12</div></SgoCol>
    </SgoRow>
    <SgoRow>
      <SgoCol v-for="n in 3" :key="n" :span="8"><div class="cell">8</div></SgoCol>
    </SgoRow>
    <SgoRow>
      <SgoCol v-for="n in 4" :key="n" :span="6"><div class="cell">6</div></SgoCol>
    </SgoRow>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
```
## col/GridFlex
```vue
<script setup lang="ts">
import { SgoRow, SgoCol } from 'sgo-ui'
</script>

<template>
  <SgoRow :wrap="false" :gutter="12">
    <SgoCol flex="6rem"><div class="cell">6rem</div></SgoCol>
    <SgoCol :flex="1"><div class="cell">剩余空间</div></SgoCol>
  </SgoRow>
</template>

<style scoped>
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
```
## col/GridOffset
```vue
<script setup lang="ts">
import { SgoRow, SgoCol } from 'sgo-ui'
</script>

<template>
  <div class="examples">
    <SgoRow v-for="n in [0, 8, 16]" :key="n">
      <SgoCol :span="8" :offset="n"
        ><div class="cell">offset {{ n }}</div></SgoCol
      >
    </SgoRow>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
.sgo-row {
  background: var(--sgo-color-bg-page);
}
</style>
```
## col/GridOrder
```vue
<script setup lang="ts">
import { SgoRow, SgoCol } from 'sgo-ui'
</script>

<template>
  <SgoRow :gutter="12">
    <SgoCol :md="16"><div class="cell">正文</div></SgoCol>
    <SgoCol :span="0" :md="{ span: 8, order: -1 }"><div class="cell">侧栏</div></SgoCol>
  </SgoRow>
</template>

<style scoped>
.cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 13%, var(--sgo-color-bg-container));
  text-align: center;
  border-radius: var(--sgo-border-radius);
  padding: 0.8rem 0;
  color: var(--sgo-color-text);
  overflow-wrap: anywhere;
}
.sgo-row {
  width: 100%;
}
</style>
```
## col/GridRatio
```vue
<script setup lang="ts">
import { SgoRow, SgoCol } from 'sgo-ui'
</script>

<template>
  <div class="examples">
    <SgoRow>
      <SgoCol :span="6"><div class="cell">6</div></SgoCol>
      <SgoCol :span="18"><div class="cell">18</div></SgoCol>
    </SgoRow>
    <SgoRow>
      <SgoCol :span="8"><div class="cell">8</div></SgoCol>
      <SgoCol :span="16"><div class="cell">16</div></SgoCol>
      <SgoCol :span="12"><div class="cell">12</div></SgoCol>
    </SgoRow>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
```
## col/GridWrap
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRow, SgoCol } from 'sgo-ui'
import { computed, onMounted, onUnmounted } from 'vue'
const width = ref(0)
const measure = () => (width.value = window.innerWidth)
onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
})
onUnmounted(() => window.removeEventListener('resize', measure))
const point = computed(
  () =>
    ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'][
      [576, 768, 992, 1200, 1600, Infinity].findIndex((v) => width.value < v)
    ],
)
const columns = computed(() => (width.value >= 992 ? 4 : width.value >= 576 ? 2 : 1))
</script>

<template>
  <div class="examples">
    <strong>当前 {{ point }} · 每行 {{ columns }} 列 · span {{ 24 / columns }}</strong>
    <SgoRow :gutter="[12, 12]">
      <SgoCol v-for="n in 4" :key="n" :xs="24" :sm="12" :lg="6">
        <div class="cell">栏目 {{ n }}</div>
      </SgoCol>
    </SgoRow>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
```
