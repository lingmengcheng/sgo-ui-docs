# SgoScrollbar · 0.1.0-alpha.5
为滚动容器提供细滚动条与定位能力，需约束滚动区域尺寸。
## 公开接口
```json
{
  "props": {
    "height": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "高度。数字按 px 处理，也可指定 CSS 长度。"
    },
    "maxHeight": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "可滚动区域的高度上限。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "axis": {
      "type": "\"both\" | \"x\" | \"y\" | undefined",
      "required": false,
      "description": "允许滚动的方向。"
    },
    "thickness": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "线条粗细，数字按 px 处理。"
    },
    "shadow": {
      "type": "boolean | undefined",
      "required": false,
      "description": "在尚有内容的边缘绘制阴影，滚动到边界时消失。"
    },
    "stable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "为传统滚动条预留空间，避免内容增减时宽度跳动。"
    },
    "contain": {
      "type": "boolean | undefined",
      "required": false,
      "description": "到达边缘后阻止滚动继续传递到页面。"
    },
    "label": {
      "type": "string | undefined",
      "required": false,
      "description": "供用户识别当前控件的名称。"
    }
  },
  "events": [
    "reach",
    "scroll",
    "scroll-end"
  ],
  "slots": [
    "default"
  ],
  "members": [
    "scrollBy",
    "scrollTo",
    "setScrollLeft",
    "setScrollTop",
    "update",
    "viewport"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-scrollbar",
    "tabindex": "0",
    "bindings": {
      "role": "label ? 'region' : undefined",
      "aria-label": "label"
    },
    "children": [
      {
        "tag": "slot"
      }
    ]
  }
]
```
## scrollbar/Basic
```vue
<script setup lang="ts">
import { SgoScrollbar } from 'sgo-ui'
</script>
<template>
  <div class="sgo-scroll-blur">
    <SgoScrollbar :height="168" label="变更记录" class="history">
      <div
        v-for="(title, i) in [
          '新增图标集',
          '更新组件文档',
          '优化表单提示',
          '增加英文文案',
          '更新主题色',
          '完善键盘导航',
          '新增导出功能',
          '调整列表间距',
        ]"
        :key="title"
        class="record"
      >
        <span>{{ title }}</span><span>v1.{{ 8 - i }}</span>
      </div>
    </SgoScrollbar>
  </div>
</template>
<style scoped>
.history {
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
}
.record span + span {
  color: var(--sgo-color-text-secondary);
}
.record {
  display: flex;
  justify-content: space-between;
  padding: 0.65rem 1rem;
  border-bottom: 1px solid var(--sgo-color-border);
  font-size: 0.875rem;
}
</style>
```
## scrollbar/Appearance
```vue
<script setup lang="ts">
import { SgoScrollbar, SgoSwitch } from 'sgo-ui'
import { ref } from 'vue'
const themed = ref(true)
</script>
<template>
  <SgoSwitch v-model="themed">使用主题色滑块</SgoSwitch>
  <SgoScrollbar
    height="9rem"
    label="导出队列"
    :thickness="themed ? 8 : undefined"
    :style="themed ? { '--sgo-scroll-thumb': 'var(--sgo-color-primary)', '--sgo-scroll-track': 'var(--sgo-color-primary-bg)' } : {}"
  >
    <div v-for="n in 16" :key="n" class="task">
      <span>月度报表 {{ n }}.pdf</span><span>{{ (n * 0.47).toFixed(1) }} MB</span>
    </div>
  </SgoScrollbar>
</template>
<style scoped>
.task {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.875rem;
  padding: 0.7rem 1rem;
  border-bottom: 1px solid var(--sgo-color-border);
}
.task span + span {
  color: var(--sgo-color-text-secondary);
}
</style>
```
## scrollbar/AutoHeight
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoScrollbar, SgoSwitch } from 'sgo-ui'
const all = ref(false)
</script>
<template>
  <SgoSwitch v-model="all">显示全部成员</SgoSwitch>
  <SgoScrollbar max-height="9rem" stable shadow label="团队成员">
    <div
      v-for="i in all ? 24 : 2"
      :key="i"
      style="
        line-height: 2.25rem;
        padding-inline: 1rem;
        border-bottom: 1px solid var(--sgo-color-border);
        font-size: 0.875rem;
      "
    >
      成员 {{ i }}
    </div>
  </SgoScrollbar>
</template>
```
## scrollbar/Both
```vue
<script setup lang="ts">
import { SgoScrollbar } from 'sgo-ui'
</script>
<template>
  <SgoScrollbar axis="both" :height="204" label="各区域每月记录数量" shadow contain class="ledger">
    <table>
      <thead>
        <tr>
          <th>区域</th>
          <th v-for="m in 12" :key="m">{{ m }} 月</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="i in 12" :key="i">
          <th>区域 {{ i }}</th>
          <td v-for="m in 12" :key="m">{{ 100 + i * 7 + m * 12 }}</td>
        </tr>
      </tbody>
    </table>
  </SgoScrollbar>
</template>
<style scoped>
.ledger {
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
}
table {
  border-spacing: 0;
  width: max-content;
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
}
th,
td {
  min-width: 5rem;
  text-align: right;
  padding: 0.65rem;
  border-bottom: 1px solid var(--sgo-color-border);
}
th {
  position: sticky;
  left: 0;
  background: var(--sgo-color-bg-container);
  text-align: start;
}
thead th {
  top: 0;
  left: auto;
  text-align: right;
  z-index: 1;
}
thead th:first-child {
  left: 0;
  z-index: 2;
  text-align: start;
}
</style>
```
## scrollbar/Horizontal
```vue
<script setup lang="ts">
import { SgoScrollbar } from 'sgo-ui'
</script>
<template>
  <SgoScrollbar axis="x" label="月度销售" style="--sgo-scroll-thumb:var(--sgo-color-primary)">
    <div class="months">
      <span v-for="i in 12" :key="i">{{ i }} 月 · {{ i * 12 + 83 }} 单</span>
    </div>
  </SgoScrollbar>
</template>
<style scoped>
.months {
  display: flex;
  width: max-content;
  gap: 1.5rem;
  padding: 0.875rem;
  font-size: 0.875rem;
}
</style>
```
## scrollbar/Position
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoScrollbar, type SgoScrollbarInstance } from 'sgo-ui'
const list = ref<SgoScrollbarInstance>()
const offset = ref(0)
const state = ref('顶部')
function report({ scrollTop }: { scrollTop: number }) {
  const el = list.value?.viewport
  if (el)
    state.value =
      scrollTop <= 1 ? '顶部' : scrollTop + el.clientHeight >= el.scrollHeight - 1 ? '底部' : '中间'
}
function jump(end: boolean) {
  const el = list.value?.viewport
  if (el) list.value?.scrollTo({ top: end ? el.scrollHeight : 0, behavior: 'smooth' })
}
</script>
<template>
  <SgoButton @click="jump(false)">开头</SgoButton>
  <SgoButton @click="list?.scrollBy({ top: 128, behavior: 'smooth' })">下移 128px</SgoButton>
  <SgoButton @click="jump(true)">末尾</SgoButton>
  <output>{{ offset }} px · {{ state }}</output>
  <SgoScrollbar
    ref="list"
    shadow
    height="10rem"
    label="任务列表"
    @scroll="(p) => (offset = Math.round(p.scrollTop))"
    @scroll-end="report"
  >
    <div v-for="i in 50" :key="i" style="line-height: 2rem">任务 {{ i }}</div>
  </SgoScrollbar>
</template>
```
