# SgoInfiniteScroll · 0.1.0-alpha.5
接近列表边界时请求下一批数据，调用方维护加载和结束状态。
## 公开接口
```json
{
  "props": {
    "error": {
      "type": "string | boolean | undefined",
      "required": false,
      "description": "失败传 true，字符串覆盖默认提示。等待用户重试。"
    },
    "empty": {
      "type": "boolean | undefined",
      "required": false,
      "description": "列表没有记录时设为 true。与 finished 一起使用，成功结束后展示空状态。"
    },
    "immediate": {
      "type": "boolean | undefined",
      "required": false,
      "description": "挂载时检查剩余空间，不足一屏时可主动请求数据。"
    },
    "loading": {
      "type": "Loading | undefined",
      "required": false,
      "description": "标记等待状态，完成后由调用方恢复。"
    },
    "finished": {
      "type": "boolean | undefined",
      "required": false,
      "description": "数据已全部加载，停止自动请求。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止操作，省略时继承上层禁用状态。"
    },
    "height": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "高度。数字按 px 处理，也可指定 CSS 长度。"
    },
    "distance": {
      "type": "number | undefined",
      "required": false,
      "description": "距离滚动末端的触发阈值，单位 px。"
    }
  },
  "events": [
    "load"
  ],
  "slots": [
    "default",
    "empty",
    "error",
    "finished",
    "loading",
    "loadingIcon"
  ],
  "members": [
    "check",
    "reset",
    "retry"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-scroll-area",
    "tabindex": "0",
    "bindings": {
      "aria-busy": "isLoading"
    },
    "children": [
      {
        "tag": "slot"
      },
      {
        "tag": "slot",
        "name": "loading",
        "condition": "showLoading",
        "conditional": true,
        "children": [
          {
            "tag": "QueryState",
            "class": "sgo-infinite-loading",
            "children": [
              {
                "tag": "template",
                "condition": "$slots.loadingIcon",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "loadingIcon"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "tag": "slot",
        "name": "error",
        "condition": "!isLoading && error",
        "conditional": true,
        "children": [
          {
            "tag": "QueryState"
          }
        ]
      },
      {
        "tag": "slot",
        "name": "empty",
        "condition": "!isLoading && finished && empty",
        "conditional": true,
        "children": [
          {
            "tag": "QueryState"
          }
        ]
      },
      {
        "tag": "slot",
        "name": "finished",
        "condition": "!isLoading && finished",
        "conditional": true
      }
    ]
  }
]
```
## infinite-scroll/Empty
```vue
<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { SgoButton, SgoInfiniteScroll } from 'sgo-ui'
const loading = ref(false)
const finished = ref(false)
let timer: ReturnType<typeof setTimeout>
function load() {
  loading.value = true
  finished.value = false
  timer = setTimeout(() => {
    loading.value = false
    finished.value = true
  }, 900)
}
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <div class="messages">
    <SgoButton :disabled="loading" @click="load">刷新分组消息</SgoButton>
    <SgoInfiniteScroll empty :height="128" :loading="loading" :finished="finished"
      aria-label="未读分组消息" @load="load" />
  </div>
</template>
<style scoped>
.messages { width: 100%; display: grid; justify-items: start; gap: var(--sgo-spacing-md) }
</style>
```
## infinite-scroll/InfiniteScroll
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInfiniteScroll } from 'sgo-ui'
const count = ref(8)
const loading = ref(false)
const total = 32
async function load() {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 700))
  count.value = Math.min(count.value + 8, total)
  loading.value = false
}
</script>

<template>
  <div class="bar">
    <strong>下载记录</strong>
    <output class="chip">{{ '已加载 ' + count + ' / ' + total }}</output>
  </div>
  <SgoInfiniteScroll class="frame" aria-label="下载记录" :height="222" :distance="40"
    :loading="loading" :finished="count === total" @load="load">
    <div v-for="i in count" :key="i" class="row">
      <span class="num">#{{ String(i).padStart(2, '0') }}</span>
      报表 {{ i }}.pdf
      <small v-if="i % 8 === 1">第 {{ Math.ceil(i / 8) }} 页</small>
    </div>
    <template #finished><div class="note">已显示全部 {{ total }} 条记录</div></template>
  </SgoInfiniteScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;width:100%;gap:.625rem;font-size:.875rem;font-variant-numeric:tabular-nums}
.note{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:.75rem;color:var(--sgo-color-text-secondary);text-align:center}
.chip{border-radius:var(--sgo-border-radius);background:var(--sgo-color-primary-bg);padding:.25rem .55rem;font-size:.8125rem}
.num{color:var(--sgo-color-text-secondary);min-width:2.75rem}
small{margin-inline-start:auto;color:var(--sgo-color-text-secondary)}
</style>
```
## infinite-scroll/ManualScroll
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInfiniteScroll, SgoButton, SgoLoading } from 'sgo-ui'
const list = ref<InstanceType<typeof SgoInfiniteScroll>>()
const count = ref(0)
const loading = ref(false)
async function load() {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 500))
  count.value += 3
  loading.value = false
}
</script>

<template>
  <div class="bar">
    <SgoButton :disabled="count > 0 || loading" @click="list?.check()">加载首屏</SgoButton>
    <output>已加载 {{ count / 3 }} 批</output>
  </div>
  <SgoInfiniteScroll ref="list" class="frame" aria-label="站内消息" :height="202" :immediate="false"
    :distance="0" :loading="loading" :finished="count >= 12" @load="load">
    <div v-if="!count && !loading" class="note">等待点击「加载首屏」</div>
    <div class="row" v-for="i in count" :key="i">站内消息 {{ i }}</div>
    <template #loading>
      <div class="note"><SgoLoading :text="'正在获取第 ' + (count / 3 + 1) + ' 批消息'" /></div>
    </template>
    <template #finished><div class="note">没有更多消息</div></template>
  </SgoInfiniteScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;width:100%;gap:.625rem;font-size:.875rem;font-variant-numeric:tabular-nums}
.note{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:.75rem;color:var(--sgo-color-text-secondary);text-align:center}
</style>
```
## infinite-scroll/PauseScroll
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInfiniteScroll, SgoSwitch, SgoButton } from 'sgo-ui'
const list = ref<InstanceType<typeof SgoInfiniteScroll>>()
const paused = ref(true)
const count = ref(6)
const loading = ref(false)
async function load() {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 600))
  count.value += 6
  loading.value = false
}
function restart() {
  count.value = 6
  list.value?.reset()
}
</script>

<template>
  <div class="bar">
    <SgoSwitch v-model="paused">暂停加载</SgoSwitch>
    <SgoButton :disabled="loading" @click="restart">回到首批</SgoButton>
    <output>{{ count === 18 ? '全部完成' : paused ? '已暂停' : '自动加载已开启' }} · {{ count }} / 18</output>
  </div>
  <SgoInfiniteScroll ref="list" class="frame" aria-label="活动日志" :height="162" :distance="0"
    :disabled="paused" :loading="loading" :finished="count >= 18" @load="load">
    <div class="row" v-for="i in count" :key="i">活动日志 {{ i }}</div>
    <template #finished><div class="note">已到末尾</div></template>
  </SgoInfiniteScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;width:100%;gap:.625rem;font-size:.875rem;font-variant-numeric:tabular-nums}
.note{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:.75rem;color:var(--sgo-color-text-secondary);text-align:center}
</style>
```
## infinite-scroll/Retry
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInfiniteScroll } from 'sgo-ui'
const error = ref(false)
const loading = ref(false)
const count = ref(3)
let attempts = 0
async function load() {
  loading.value = true
  error.value = false
  await new Promise(resolve => setTimeout(resolve, 600))
  if (++attempts === 1) error.value = true
  else count.value += 3
  loading.value = false
}
</script>

<template>
  <SgoInfiniteScroll class="frame" aria-label="分组消息" :height="222"
    :error="error" :loading="loading" :finished="count === 6" @load="load">
    <div v-for="i in count" :key="i" class="row">分组消息 {{ i }}<small v-if="i > 3" class="chip">已补载</small></div>
    <template #finished><div class="note">全部 6 条消息已加载</div></template>
  </SgoInfiniteScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.note{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:.75rem;color:var(--sgo-color-text-secondary);text-align:center}
.chip{border-radius:var(--sgo-border-radius);background:var(--sgo-color-primary-bg);padding:.25rem .55rem;font-size:.8125rem}
</style>
```
