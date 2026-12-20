# SgoCountUp · 0.1.0-alpha.5
为数值变化添加过渡动画，完整指标展示用 SgoStatistic。
## 公开接口
```json
{
  "props": {
    "value": {
      "type": "number",
      "required": true,
      "description": "当前值，参与模型匹配时保留原始类型。"
    },
    "startValue": {
      "type": "number | undefined",
      "required": false,
      "description": "首次播放的起始数值。"
    },
    "mode": {
      "type": "\"roll\" | \"count\" | undefined",
      "required": false,
      "description": "roll 以滚轮展示数字，count 插值更新数值。"
    },
    "precision": {
      "type": "number | undefined",
      "required": false,
      "description": "保留的小数位数。"
    },
    "duration": {
      "type": "number | undefined",
      "required": false,
      "description": "动画时长，单位毫秒。"
    },
    "delay": {
      "type": "number | undefined",
      "required": false,
      "description": "延迟开始的毫秒数。"
    },
    "autoplay": {
      "type": "boolean | undefined",
      "required": false,
      "description": "挂载后自动播放。"
    },
    "useGrouping": {
      "type": "boolean | undefined",
      "required": false,
      "description": "按数字区域设置使用分组分隔符。"
    },
    "groupSeparator": {
      "type": "string | undefined",
      "required": false,
      "description": "分组符，未指定时遵循 locale，关闭分组时忽略。"
    },
    "decimalSeparator": {
      "type": "string | undefined",
      "required": false,
      "description": "小数分隔符，仅替换数字的小数点。"
    },
    "locale": {
      "type": "string | undefined",
      "required": false,
      "description": "Intl 数字格式所用的区域代码，默认取语言包的 numberLocale。"
    },
    "prefix": {
      "type": "string | undefined",
      "required": false,
      "description": "数值前的文本，例如货币符号。"
    },
    "suffix": {
      "type": "string | undefined",
      "required": false,
      "description": "数值后的文本，例如计量单位。"
    },
    "easing": {
      "type": "\"linear\" | \"ease-out\" | undefined",
      "required": false,
      "description": "数值随时间变化的缓动曲线。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "paused": {
      "type": "boolean | undefined",
      "required": false,
      "description": "暂停数值动画，再次传入 false 时继续播放。"
    }
  },
  "events": [
    "finish",
    "start",
    "update:paused"
  ],
  "slots": [
    "prefix",
    "suffix"
  ],
  "members": [
    "finish",
    "pause",
    "play",
    "reset",
    "restart"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "span",
    "class": "sgo-count-up",
    "children": [
      {
        "tag": "slot",
        "name": "prefix"
      },
      {
        "tag": "span",
        "class": "sgo-sr-only"
      },
      {
        "tag": "span",
        "aria-hidden": "true",
        "class": "sgo-count-up__value",
        "children": [
          {
            "tag": "template",
            "condition": "rolling",
            "conditional": true,
            "children": [
              {
                "tag": "template",
                "children": [
                  {
                    "tag": "span",
                    "class": "sgo-count-up__wheel",
                    "condition": "column.sequence",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          {
                            "tag": "span"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "tag": "span",
                    "conditional": true
                  }
                ]
              }
            ]
          },
          {
            "tag": "template",
            "conditional": true
          }
        ]
      },
      {
        "tag": "slot",
        "name": "suffix"
      }
    ]
  }
]
```
## count-up/CountBasic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCountUp, SgoButton } from 'sgo-ui'
const counter = ref<InstanceType<typeof SgoCountUp>>()
</script>

<template>
  <SgoCountUp ref="counter" :value="12860" />
  <SgoButton @click="counter?.restart()">重新播放</SgoButton>
</template>
```
## count-up/CountControl
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCountUp, SgoButton } from 'sgo-ui'
const counter = ref<InstanceType<typeof SgoCountUp>>()
const state = ref('idle')
function play() {
  state.value = 'playing'
  counter.value?.play()
}
</script>

<template>
  <div class="stack">
    <SgoCountUp
      ref="counter"
      :autoplay="false"
      mode="count"
      :start-value="100"
      :value="0"
      :delay="300"
      :duration="5000"
      easing="linear"
      suffix="%"
      @finish="state = 'done'"
    />
    <div class="tools">
      <SgoButton :disabled="state === 'playing'" @click="play">{{
        state === 'paused' ? '继续' : state === 'done' ? '重播' : '开始'
      }}</SgoButton>
      <SgoButton
        :disabled="state !== 'playing'"
        @click="counter?.pause(); state = 'paused'"
        >暂停</SgoButton
      >
      <SgoButton :disabled="state === 'done'" @click="counter?.finish()">直接完成</SgoButton>
      <SgoButton
        @click="counter?.reset(); state = 'idle'"
        >重置</SgoButton
      >
      <output>{{ state === 'done' ? '倒数结束' : '' }}</output>
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
.tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
}
</style>
```
## count-up/CountFormat
```vue
<script setup lang="ts">
import { SgoCountUp } from 'sgo-ui'
</script>

<template>
  <div class="metrics">
    <div><small>成交额</small><SgoCountUp :value="12580.3" :precision="2" prefix="¥" /></div>
    <div><small>完成率</small><SgoCountUp :value="86.5" :precision="1" suffix="%" /></div>
    <div><small>德国格式</small><SgoCountUp locale="de-DE" :value="4380.25" /></div>
  </div>
</template>

<style scoped>
.metrics {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  gap: 1rem;
}
.metrics > div {
  display: grid;
  gap: 0.25rem;
}
small {
  color: var(--sgo-color-text-secondary);
}
</style>
```
## count-up/CountModes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCountUp, SgoButton } from 'sgo-ui'
const modes = ['roll', 'count'] as const
const version = ref(0)
</script>

<template>
  <div class="compare" :key="version">
    <div v-for="mode in modes" :key="mode">
      <small>{{ mode === 'roll' ? '逐位翻滚' : '连续计数' }}</small>
      <SgoCountUp :mode="mode" :start-value="120" :value="3860" :duration="2400" />
    </div>
  </div>
  <SgoButton @click="version++">同时重播</SgoButton>
</template>

<style scoped>
.compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: min(100%, 22rem);
  gap: 0.75rem;
}
.compare > div {
  display: grid;
  gap: 0.25rem;
}
small {
  color: var(--sgo-color-text-secondary);
}
</style>
```
## count-up/CountSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoCountUp, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoCountUp :size="size" :value="268"><template #suffix><small style="font-size:.6em;margin-inline-start:.25em">人</small></template></SgoCountUp>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## count-up/CountUpdate
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCountUp, SgoButton } from 'sgo-ui'
const target = ref(1200)
</script>

<template>
  <div class="stack">
    <SgoCountUp :value="target" :duration="1200" mode="count" />
    <div class="tools">
      <SgoButton @click="target -= 500">减少 500</SgoButton>
      <SgoButton @click="target += 500">增加 500</SgoButton>
      <SgoButton @click="target = -120">负数</SgoButton>
      <output>目标 {{ target }}</output>
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
.tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
}
</style>
```
