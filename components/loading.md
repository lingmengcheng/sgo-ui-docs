# SgoLoading · 0.1.0-alpha.5
为异步区域显示加载遮罩，服务句柄在请求结束后关闭。
## 公开接口
```json
{
  "props": {
    "loading": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标记等待状态，完成后由调用方恢复。"
    },
    "spinning": {
      "type": "boolean | undefined",
      "required": false,
      "description": "控制指示器显示，优先于 loading。"
    },
    "description": {
      "type": "string | undefined",
      "required": false,
      "description": "等待提示，默认插槽优先。"
    },
    "delay": {
      "type": "number | undefined",
      "required": false,
      "description": "延迟开始的毫秒数。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "text": {
      "type": "string | undefined",
      "required": false,
      "description": "加载说明，默认取自当前语言包。"
    },
    "showText": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否显示加载文案，隐藏时保留无障碍说明。"
    },
    "customClass": {
      "type": "string | undefined",
      "required": false,
      "description": "附加到根节点的自定义类名。"
    }
  },
  "events": [],
  "slots": [
    "spinner",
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
    "role": "status",
    "aria-live": "polite",
    "condition": "visible",
    "conditional": true,
    "children": [
      {
        "tag": "span",
        "class": "sgo-loading__spinner",
        "children": [
          {
            "tag": "slot",
            "name": "spinner",
            "children": [
              {
                "tag": "Spinner"
              }
            ]
          }
        ]
      },
      {
        "tag": "span",
        "class": "sgo-loading__text",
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
## loading/LoadingBasic
```vue
<script setup lang="ts">
import { SgoLoading } from 'sgo-ui'
</script>

<template>
  <SgoLoading />
  <SgoLoading text="正在同步订单" />
  <SgoLoading :show-text="false" text="正在读取数据" />
</template>
```
## loading/LoadingCustom
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { LoaderCircle } from '@lucide/vue'
import { SgoButton, SgoIcon, SgoLoading, vLoading } from 'sgo-ui'

const busy = ref(false)
const options = {
  text: '正在导出报表',
  background: 'color-mix(in srgb, var(--sgo-color-primary) 8%, transparent)',
  customClass: 'report-loading',
}
</script>

<template>
  <div class="custom-loading-example">
    <SgoButton color="primary" variant="solid" @click="busy = !busy">
      {{ busy ? '结束加载' : '预览自定义遮罩' }}
    </SgoButton>

    <section v-loading="{ loading: busy, ...options }" class="report-panel">
      <strong>2026 年第一季度经营报表</strong>
      <span>收入　¥ 248,600</span>
      <span>订单　1,284 笔</span>
    </section>

    <div class="inline-example">
      <SgoLoading text="正在连接服务">
        <template #spinner>
          <SgoIcon spin><LoaderCircle /></SgoIcon>
        </template>
      </SgoLoading>
      <span>自定义行内图标，通过主题色继承颜色。</span>
    </div>
  </div>
</template>

<style scoped>
.custom-loading-example{display:grid;justify-items:start;gap:1rem;width:100%}
.report-panel{position:relative;display:grid;gap:.35rem;box-sizing:border-box;width:min(100%,34rem);min-height:8rem;align-content:center;padding:1.25rem 1.5rem;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);color:var(--sgo-color-text)}
.report-panel strong{font-size:1rem}
.report-panel span{color:var(--sgo-color-text-secondary);font-size:.875rem}
:deep(.report-loading){border:1px solid var(--sgo-color-primary);backdrop-filter:blur(2px)}
.inline-example{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem;color:var(--sgo-color-text-secondary);font-size:.875rem}
</style>
```
## loading/LoadingDelay
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoLoading } from 'sgo-ui'

const pending = ref(false)
const result = ref('')
async function run(duration: number) {
  pending.value = true
  result.value = ''
  await new Promise(resolve => setTimeout(resolve, duration))
  result.value = '请求完成 · ' + duration + ' ms'
  pending.value = false
}
</script>

<template>
  <SgoButton :disabled="pending" @click="run(100)">快速请求</SgoButton>
  <SgoButton :disabled="pending" @click="run(1500)">慢请求</SgoButton>
  <div class="result">
    <SgoLoading :spinning="pending" description="正在读取" :delay="200" />
    <output>{{ result }}</output>
  </div>
</template>

<style scoped>
.result{display:flex;align-items:center;min-height:1.5rem;font-size:.875rem}
</style>
```
## loading/LoadingRegion
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoLoading } from 'sgo-ui'

const count = ref(24)
const pending = ref(false)
async function refresh() {
  pending.value = true
  await new Promise(resolve => setTimeout(resolve, 1200))
  count.value += 3
  pending.value = false
}
</script>

<template>
  <div class="summary">
    <div class="heading">
      <strong>今日订单</strong>
      <SgoLoading :loading="pending" text="正在更新" />
    </div>
    <output :aria-busy="pending">{{ count }} 单</output>
    <SgoButton :disabled="pending" @click="refresh">刷新</SgoButton>
  </div>
</template>

<style scoped>
.summary{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:.5rem;width:min(100%,24rem);padding:1rem;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);box-sizing:border-box}
.heading{display:flex;gap:.625rem;align-items:center;grid-column:1/-1;min-height:1.5rem;font-size:.875rem}
output{font-size:1.25rem;font-variant-numeric:tabular-nums}
</style>
```
## loading/LoadingSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoLoading, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoLoading :size="size"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
