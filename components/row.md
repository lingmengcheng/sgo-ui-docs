# SgoRow · 0.1.0-alpha.5
组织栅格行并控制列间距，配合 SgoCol 使用。
## 公开接口
```json
{
  "props": {
    "tag": {
      "type": "string | undefined",
      "required": false,
      "description": "渲染的原生容器标签。"
    },
    "gutter": {
      "type": "GridGap | readonly [GridGap, GridGap] | undefined",
      "required": false,
      "description": "列间距，可按响应式断点分别设置。"
    },
    "justify": {
      "type": "\"start\" | \"end\" | \"center\" | \"space-between\" | \"space-around\" | \"space-evenly\" | undefined",
      "required": false,
      "description": "主轴方向的子项分布方式。"
    },
    "align": {
      "type": "\"start\" | \"end\" | \"center\" | \"stretch\" | \"baseline\" | undefined",
      "required": false,
      "description": "内容在可用空间内的对齐方式。"
    },
    "wrap": {
      "type": "boolean | undefined",
      "required": false,
      "description": "空间不足时是否允许换行。"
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
    "class": "sgo-row",
    "is": "tag",
    "children": [
      {
        "tag": "slot"
      }
    ]
  }
]
```
## row/GridAlign
```vue
<script setup lang="ts">
import { SgoRow, SgoCol } from 'sgo-ui'
const modes = ['start', 'center', 'end'] as const
</script>

<template>
  <div class="examples">
    <div v-for="mode in modes" :key="mode">
      <small>align = {{ mode }}</small>
      <SgoRow :align="mode" :gutter="8">
        <SgoCol v-for="n in [2, 4, 3]" :key="n" :span="8">
          <div class="cell" :style="{ lineHeight: n + 'rem' }">{{ n }}rem</div>
        </SgoCol>
      </SgoRow>
    </div>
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
small {
  display: block;
  margin-bottom: 0.4rem;
  color: var(--sgo-color-text-secondary);
}
.sgo-row {
  background: var(--sgo-color-bg-page);
}
.cell {
  padding: 0;
}
</style>
```
## row/GridGap
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRow, SgoCol, SgoSwitch } from 'sgo-ui'
const spaced = ref(true)
</script>

<template>
  <div class="examples">
    <SgoSwitch v-model="spaced">增加垂直间距</SgoSwitch>
    <SgoRow :gutter="spaced ? [16, 12] : 16">
      <SgoCol v-for="n in 6" :key="n" :span="8"
        ><div class="cell">{{ n }}</div></SgoCol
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
</style>
```
## row/GridJustify
```vue
<script setup lang="ts">
import { SgoRow, SgoCol } from 'sgo-ui'
const modes = ['start', 'center', 'end', 'space-between', 'space-around', 'space-evenly'] as const
</script>

<template>
  <div class="examples">
    <div v-for="mode in modes" :key="mode">
      <small>justify = {{ mode }}</small>
      <SgoRow :justify="mode">
        <SgoCol v-for="n in 3" :key="n" :span="4"
          ><div class="cell">{{ n }}</div></SgoCol
        >
      </SgoRow>
    </div>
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
small {
  display: block;
  margin-bottom: 0.4rem;
  color: var(--sgo-color-text-secondary);
}
.sgo-row {
  background: var(--sgo-color-bg-page);
}
</style>
```
## row/GridNested
```vue
<script setup lang="ts">
import { SgoRow, SgoCol } from 'sgo-ui'
</script>

<template>
  <SgoRow :gutter="12">
    <SgoCol :span="8"><div class="cell">8</div></SgoCol>
    <SgoCol :span="16">
      <SgoRow :gutter="8">
        <SgoCol :span="12"><div class="cell">12</div></SgoCol>
        <SgoCol :span="12"><div class="cell">12</div></SgoCol>
      </SgoRow>
    </SgoCol>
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
## row/GridNoWrap
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRow, SgoCol, SgoSwitch } from 'sgo-ui'
const single = ref(false)
</script>

<template>
  <div class="examples">
    <SgoSwitch v-model="single">保持单行</SgoSwitch>
    <div style="overflow: auto">
      <SgoRow :wrap="!single" :gutter="[12, 12]">
        <SgoCol v-for="i in 5" :key="i" :span="8"
          ><div class="cell">栏目 {{ i }}</div></SgoCol
        >
      </SgoRow>
    </div>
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
## row/GridRow
```vue
<script setup lang="ts">
import { SgoRow, SgoCol } from 'sgo-ui'
</script>

<template>
  <SgoRow :gutter="16">
    <SgoCol :span="12"><div class="cell">左列</div></SgoCol>
    <SgoCol :span="12"><div class="cell">右列</div></SgoCol>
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
## row/GridRowGap
```vue
<script setup lang="ts">
import { SgoRow, SgoCol } from 'sgo-ui'
</script>

<template>
  <SgoRow :gutter="{ xs: 8, sm: 16, lg: 32 }">
    <SgoCol v-for="i in 2" :key="i" :span="12"
      ><div class="cell">栏目 {{ i }}</div></SgoCol
    >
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
