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
    "indicator": {
      "type": "LoadingIndicator | undefined",
      "required": false,
      "description": "加载指示器，默认旋转，组件的 loadingIcon 插槽优先。"
    },
    "direction": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "图文排列，默认同行，vertical 时图标在文字上方。"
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
    }
  },
  "events": [],
  "slots": [
    "default",
    "loadingIcon"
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
    "class": "sgo-loading",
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
            "name": "loadingIcon",
            "children": [
              {
                "tag": "Indicator"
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
## loading/Direction
```vue
<script setup lang="ts">
import { SgoLoading } from 'sgo-ui'
</script>

<template>
  <div class="directions">
    <SgoLoading indicator="orbit" text="正在同步记录" />
    <SgoLoading indicator="orbit" direction="vertical" text="正在同步记录" />
  </div>
</template>

<style scoped>
.directions{display:grid;width:100%;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));place-items:center;gap:var(--sgo-spacing-2xl)}
</style>
```
## loading/Handle
```vue
<script setup lang="ts">
import { onUnmounted, ref, shallowRef } from 'vue'
import { SgoButton, SgoLoading, type LoadingHandle } from 'sgo-ui'
const target = ref<HTMLElement>()
const handle = shallowRef<LoadingHandle>()
function start() {
  if (target.value && !handle.value) {
    handle.value = SgoLoading.service({ target: target.value, text: '正在上传', indicator: 'bars' })
  }
}
function finish() {
  handle.value?.close()
  handle.value = undefined
}
onUnmounted(finish)
</script>

<template>
  <SgoButton :disabled="!!handle" @click="start">开始上传</SgoButton>
  <SgoButton :disabled="!handle" @click="handle?.update({ indicator: 'orbit', text: '正在校验' })">切换到校验</SgoButton>
  <SgoButton :disabled="!handle" @click="finish">关闭遮罩</SgoButton>
  <div ref="target" class="file">记录明细.csv</div>
</template>

<style scoped>
.file{display:grid;place-items:center;width:100%;min-height:7rem;background:var(--sgo-color-fill-tertiary);border-radius:var(--sgo-border-radius)}
</style>
```
## loading/Indicators
```vue
<script setup lang="ts">
import { SgoLoading } from 'sgo-ui'
</script>
<template>
  <div class="indicators">
    <SgoLoading indicator="spin" text="正在刷新"/>
    <SgoLoading indicator="dots" text="等待回复"/>
    <SgoLoading indicator="bars" text="处理音频"/>
    <SgoLoading indicator="ripple" text="连接设备"/>
    <SgoLoading indicator="orbit" text="同步数据"/>
  </div>
</template>
<style scoped>
.indicators{display:grid;width:100%;gap:1.5rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))}
</style>
```
## loading/Lifecycle
```vue
<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { SgoProgress, SgoSkeleton, SgoButton, SgoLoading } from 'sgo-ui'

const stage = ref<'idle' | 'route' | 'first' | 'refresh'>('idle')
const orders = ref(128)
let timer: ReturnType<typeof setTimeout>
function enter() {
  stage.value = 'route'
  timer = setTimeout(() => {
    stage.value = 'first'
    timer = setTimeout(() => { stage.value = 'idle' }, 1400)
  }, 1200)
}
function refresh() {
  stage.value = 'refresh'
  timer = setTimeout(() => { orders.value += 3; stage.value = 'idle' }, 1200)
}
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <SgoButton :disabled="stage !== 'idle'" @click="enter">模拟进入页面</SgoButton>
  <SgoButton :disabled="stage !== 'idle'" @click="refresh">刷新记录</SgoButton>
  <div class="report">
    <SgoProgress v-if="stage === 'route'" indeterminate width="100%" :stroke-width="2"
      class="top" aria-label="正在打开记录页" />
    <SgoSkeleton :loading="stage === 'first'" :rows="1" active>
      <strong>今日记录</strong>
      <div>{{ orders }} 场</div>
      <SgoLoading :loading="stage === 'refresh'" size="small" text="正在更新" />
    </SgoSkeleton>
  </div>
</template>

<style scoped>
.report{position:relative;box-sizing:border-box;width:100%;padding:var(--sgo-spacing-xl);min-height:8rem;line-height:1.8;background:var(--sgo-color-bg-container)}
.report .top{position:absolute;inset:0 0 auto}
</style>
```
## loading/LoadingBasic
```vue
<script setup lang="ts">
import { SgoLoading } from 'sgo-ui'
</script>

<template>
  <SgoLoading />
  <SgoLoading text="正在同步记录" />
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
      <span>项目　1,284 场</span>
    </section>

    <div class="inline-example">
      <SgoLoading text="正在连接服务">
        <template #loadingIcon>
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
    <SgoLoading :loading="pending" text="正在读取" :delay="200" />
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
import { onUnmounted, ref } from 'vue'
import { RefreshCw } from '@lucide/vue'
import { SgoButton, SgoLoading } from 'sgo-ui'

const orders = ref(128)
const pending = ref(false)
let timer: ReturnType<typeof setTimeout>

function refresh() {
  if (pending.value) return
  pending.value = true
  timer = setTimeout(() => {
    orders.value += 3
    pending.value = false
  }, 1500)
}
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <div class="summary">
    <div class="heading">
      <strong>今日记录</strong>
      <SgoButton size="small" :disabled="pending" @click="refresh">
        <template #icon><RefreshCw :size="14" /></template>
        刷新
      </SgoButton>
    </div>
    <div class="stats" aria-live="polite" :aria-busy="pending">
      <div>记录总数<b>{{ orders }}</b></div>
      <div>已审核<b>96</b></div>
      <div>待审核<b>{{ orders - 96 }}</b></div>
    </div>
    <div class="status">
      <SgoLoading v-if="pending" size="small" indicator="orbit" text="正在同步记录" />
      <span v-else>{{ orders === 128 ? '数据已同步' : '已同步 · 新增 3 场' }}</span>
    </div>
  </div>
</template>

<style scoped>
.summary{width:min(100%,32rem);box-sizing:border-box;padding:var(--sgo-spacing-xl);border-radius:var(--sgo-border-radius-lg);background:var(--sgo-color-bg-container);box-shadow:0 0 0 1px var(--sgo-color-border-secondary);font-size:var(--sgo-font-size-md)}
.heading,.status{display:flex;align-items:center}
.heading{justify-content:space-between}
.stats{display:grid;grid-template-columns:repeat(3,1fr);margin-block:var(--sgo-spacing-xl)}
.stats,.status,.status :deep(.sgo-loading){color:var(--sgo-color-text-secondary);font-size:var(--sgo-caption-font-size)}
.stats b{display:block;color:var(--sgo-color-text);font-size:1.375rem;font-weight:500;font-variant-numeric:tabular-nums;margin-top:var(--sgo-spacing-xs)}
.status{line-height:20px;min-height:20px;box-sizing:content-box;padding-top:var(--sgo-spacing-lg);border-top:1px solid var(--sgo-color-border-secondary)}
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
## loading/Priority
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoConfigProvider, SgoSwitch, SgoLoading } from 'sgo-ui'
const busy = ref(true)
</script>

<template>
  <SgoSwitch v-model="busy">显示加载状态</SgoSwitch>
  <SgoConfigProvider class="priority" :loading="{ indicator: 'orbit', delay: 200 }">
    <SgoButton :loading="busy">继承四点旋转</SgoButton>
    <SgoButton :loading="busy && { indicator: 'dots', delay: 0 }">立即跳点</SgoButton>
    <SgoConfigProvider :loading="{ indicator: 'bars' }">
      <SgoLoading :loading="busy">继承 200 毫秒延迟</SgoLoading>
    </SgoConfigProvider>
    <SgoButton :loading="busy && { indicator: 'dots' }">
      <template #loadingIcon><span aria-hidden="true">⌛</span></template>
      插槽优先
    </SgoButton>
  </SgoConfigProvider>
</template>

<style scoped>
.priority{display:flex;align-items:center;gap:var(--sgo-spacing-xl);flex-wrap:wrap;width:100%}
</style>
```
## loading/Shared
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoConfigProvider, type LoadingIndicator, SgoSegmented, SgoButton, SgoLoading, SgoSwitch } from 'sgo-ui'
const effect = ref<LoadingIndicator>('orbit')
const options = ['spin', 'dots', 'bars', 'ripple', 'orbit']
</script>

<template>
  <SgoSegmented v-model="effect" :options="options" aria-label="加载图形" />
  <SgoConfigProvider class="shared" :loading="{ indicator: effect }">
    <SgoButton loading>提交</SgoButton>
    <SgoSwitch loading aria-label="同步" />
    <SgoLoading text="正在同步" />
  </SgoConfigProvider>
</template>

<style scoped>
.shared{display:flex;align-items:center;flex-wrap:wrap;gap:var(--sgo-spacing-xl);width:100%}
</style>
```
