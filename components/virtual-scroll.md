# SgoVirtualScroll · 0.1.0-alpha.5
仅渲染可见窗口附近的条目，适合已加载的大列表。
## 公开接口
```json
{
  "props": {
    "loading": {
      "type": "Loading | undefined",
      "required": false,
      "description": "标记等待状态，完成后由调用方恢复。"
    },
    "items": {
      "type": "readonly unknown[]",
      "required": true,
      "description": "按展示顺序提供的数据列表。"
    },
    "itemHeight": {
      "type": "number | ((item: unknown, index: number) => number)",
      "required": true,
      "description": "每项像素尺寸或按项计算尺寸的函数，横向时表示宽度。"
    },
    "horizontal": {
      "type": "boolean | undefined",
      "required": false,
      "description": "切换为横向布局。"
    },
    "height": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "高度。数字按 px 处理，也可指定 CSS 长度。"
    },
    "overscan": {
      "type": "number | undefined",
      "required": false,
      "description": "在可见区域前后额外挂载的项目数。"
    },
    "itemKey": {
      "type": "((item: unknown, index: number) => PropertyKey) | undefined",
      "required": false,
      "description": "返回稳定的渲染键，列表重排时应使用业务 id。"
    }
  },
  "events": [
    "range-change",
    "visible-change"
  ],
  "slots": [
    "default",
    "empty",
    "loading",
    "loadingIcon"
  ],
  "members": [
    "scrollTo",
    "scrollToIndex"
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
    "role": "group",
    "tabindex": "0",
    "bindings": {
      "aria-busy": "isLoading || undefined"
    },
    "children": [
      {
        "tag": "QueryState",
        "condition": "showLoading && !items.length",
        "conditional": true,
        "children": [
          {
            "tag": "template",
            "condition": "$slots.loading",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "loading"
              }
            ]
          },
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
      },
      {
        "tag": "div",
        "class": "sgo-virtual-loading",
        "condition": "showLoading",
        "conditional": true,
        "children": [
          {
            "tag": "div",
            "children": [
              {
                "tag": "slot",
                "name": "loading",
                "children": [
                  {
                    "tag": "SgoLoading",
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
              }
            ]
          }
        ]
      },
      {
        "tag": "slot",
        "name": "empty",
        "condition": "!items.length && !loading",
        "conditional": true,
        "children": [
          {
            "tag": "QueryState"
          }
        ]
      },
      {
        "tag": "div",
        "role": "list",
        "condition": "items.length",
        "conditional": true,
        "children": [
          {
            "tag": "div",
            "role": "listitem",
            "bindings": {
              "aria-posinset": "start+i+1",
              "aria-setsize": "items.length"
            },
            "children": [
              {
                "tag": "slot"
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## virtual-scroll/FilterRows
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoVirtualScroll, SgoInput, SgoButton } from 'sgo-ui'
import { computed, nextTick, watch } from 'vue'
const list = ref<InstanceType<typeof SgoVirtualScroll>>()
const query = ref('')
const rows = Array.from({ length: 2000 }, (_, i) => '工单 ' + (i + 1))
const results = computed(() => rows.filter(row => row.includes(query.value.trim())))
watch(query, async () => {
  await nextTick()
  list.value?.scrollTo(0)
})
</script>

<template>
  <SgoInput v-model="query" clearable placeholder="输入编号，如 123" aria-label="筛选工单" />
  <output>匹配 {{ results.length }} 条</output>
  <SgoVirtualScroll ref="list" class="frame" :items="results" :item-key="item => String(item)"
    :item-height="40" :height="202" aria-label="筛选后的工单">
    <template #default="{ item }"><div class="row">{{ item }}</div></template>
    <template #empty>
      <div class="note">没有匹配的工单 <SgoButton @click="query = ''">清空筛选</SgoButton></div>
    </template>
  </SgoVirtualScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.note{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:.75rem;color:var(--sgo-color-text-secondary);text-align:center}
.note{box-sizing:border-box;height:100%}
</style>
```
## virtual-scroll/Horizontal
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoVirtualScroll, SgoButton } from 'sgo-ui'
const list = ref<InstanceType<typeof SgoVirtualScroll>>()
const items = Array.from({ length: 500 }, (_, i) => '素材 ' + (i + 1))
const width = (_: unknown, i: number) => i % 2 ? 120 : 176
</script>

<template>
  <SgoButton @click="list?.scrollTo(0)">返回首张</SgoButton>
  <SgoButton @click="list?.scrollToIndex(49, 'center')">查看第 50 张</SgoButton>
  <SgoVirtualScroll ref="list" class="frame" horizontal :items="items" :height="116" :item-height="width" aria-label="素材列表">
    <template #default="{ item, index }">
      <div class="card" :class="{ target:index === 49 }">{{ item }}<small>宽 {{ width(item, index) }}px</small></div>
    </template>
  </SgoVirtualScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.card{display:grid;place-content:center;gap:.25rem;height:76px;margin:10px 4px;text-align:center;background:var(--sgo-color-bg-page);border-radius:var(--sgo-border-radius)}
.target{background:var(--sgo-color-primary-bg);box-shadow:inset 0 0 0 1px var(--sgo-color-primary)}
small{color:var(--sgo-color-text-secondary)}
</style>
```
## virtual-scroll/Locate
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoVirtualScroll, SgoButton } from 'sgo-ui'
const list = ref<InstanceType<typeof SgoVirtualScroll>>()
const tasks = Array.from({ length: 1000 }, (_, i) => '任务 ' + (i + 1))
</script>

<template>
  <SgoButton @click="list?.scrollToIndex(499, 'start')">置顶</SgoButton>
  <SgoButton @click="list?.scrollToIndex(499, 'center')">居中</SgoButton>
  <SgoButton @click="list?.scrollToIndex(499, 'end')">置底</SgoButton>
  <SgoButton @click="list?.scrollTo(0)">返回开头</SgoButton>
  <SgoVirtualScroll ref="list" class="frame" aria-label="任务列表" :items="tasks" :item-height="40" :height="202">
    <template #default="{ item, index }">
      <div class="row" :class="{ target:index === 499 }">{{ item }}<strong v-if="index === 499">定位目标</strong></div>
    </template>
  </SgoVirtualScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.target{background:var(--sgo-color-primary-bg);box-shadow:inset 3px 0 var(--sgo-color-primary)}
</style>
```
## virtual-scroll/VariableRows
```vue
<script setup lang="ts">
import { SgoVirtualScroll } from 'sgo-ui'
const events = Array.from({ length: 300 }, (_, i) => i % 3 === 0 ? '版本发布' : '自动检查通过')
const size = (item: unknown) => item === '版本发布' ? 72 : 40
</script>

<template>
  <SgoVirtualScroll class="frame" :items="events" :item-height="size" :height="234" aria-label="发布日志">
    <template #default="{ item, index }">
      <div class="row">
        <span class="num">{{ index + 1 }}</span>
        <div>{{ item }}<small v-if="item === '版本发布'">已更新版本 v2.0.{{ index / 3 }}</small></div>
        <span class="chip">{{ size(item) }}px</span>
      </div>
    </template>
  </SgoVirtualScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.chip{border-radius:var(--sgo-border-radius);background:var(--sgo-color-primary-bg);padding:.25rem .55rem;font-size:.8125rem}
.num{color:var(--sgo-color-text-secondary);min-width:2.75rem}
.row{height:100%}
small{display:block;color:var(--sgo-color-text-secondary);margin-top:.25rem}
.chip{margin-inline-start:auto}
</style>
```
## virtual-scroll/VirtualLoading
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoVirtualScroll, SgoButton } from 'sgo-ui'

const rows = ref<number[]>([])
const loading = ref(false)
const version = ref(0)
async function fetchOrders() {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 1500))
  rows.value = Array.from({length: 1000}, (_, i) => i + 1)
  version.value++
  loading.value = false
}
</script>

<template>
  <SgoButton :disabled="loading" @click="fetchOrders">{{ rows.length ? '刷新记录' : '加载记录' }}</SgoButton>
  <output v-if="version">数据版本 {{ version }}</output>
  <SgoVirtualScroll class="orders" aria-label="异步记录列表" :loading="loading"
    :items="rows" :height="202" :item-height="40">
    <template #empty><div class="placeholder">点击「加载记录」获取数据</div></template>
    <template #default="{ item }"><div class="order">记录 {{ item }}</div></template>
  </SgoVirtualScroll>
</template>

<style scoped>
.orders{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);font-size:.875rem}
.placeholder{display:grid;place-items:center;height:100%;color:var(--sgo-color-text-secondary)}
.order{display:flex;align-items:center;height:100%;box-sizing:border-box;border-bottom:1px solid var(--sgo-color-border);padding-inline:.875rem}
</style>
```
## virtual-scroll/VirtualScroll
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoVirtualScroll, SgoSegmented } from 'sgo-ui'
const items = Array.from({ length: 10000 }, (_, i) => '记录 ' + String(i + 1).padStart(5, '0'))
const buffer = ref(4)
const visible = ref('')
const mounted = ref(0)
function onVisible(start: number, end: number) {
  visible.value = (start + 1) + ' – ' + end
}
function onRange(start: number, end: number) {
  mounted.value = end - start
}
</script>

<template>
  <div class="bar">
    <strong>共 10,000 条</strong>
    <span>可见 {{ visible }}</span>
    <output class="chip">挂载 {{ mounted }} 行</output>
  </div>
  <SgoVirtualScroll class="frame" :items="items" :item-height="40" :height="242"
    aria-label="记录列表" :overscan="buffer" @visible-change="onVisible" @range-change="onRange">
    <template #default="{ item, index }">
      <div class="row"><span class="num">{{ index + 1 }}</span>{{ item }}</div>
    </template>
  </SgoVirtualScroll>
  <div class="bar">
    <span>每侧缓冲行数</span>
    <SgoSegmented v-model="buffer" :options="[0, 4, 12]" aria-label="每侧缓冲行数" />
  </div>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;width:100%;gap:.625rem;font-size:.875rem;font-variant-numeric:tabular-nums}
.chip{border-radius:var(--sgo-border-radius);background:var(--sgo-color-primary-bg);padding:.25rem .55rem;font-size:.8125rem}
.num{color:var(--sgo-color-text-secondary);min-width:2.75rem}
</style>
```
