# SgoStatistic · 0.1.0-alpha.5
展示指标数值、单位与格式，单纯数字过渡用 SgoCountUp。
## 公开接口
```json
{
  "props": {
    "value": {
      "type": "string | number | null | undefined",
      "required": false,
      "description": "展示原始数值或字符串，缺失时使用 placeholder。"
    },
    "title": {
      "type": "string | undefined",
      "required": false,
      "description": "标题文本，可通过标题区域的插槽自定义内容。"
    },
    "precision": {
      "type": "number | undefined",
      "required": false,
      "description": "保留的小数位数。"
    },
    "locale": {
      "type": "string | undefined",
      "required": false,
      "description": "Intl 数字格式所用的区域代码，默认取语言包的 numberLocale。"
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
    "placeholder": {
      "type": "string | undefined",
      "required": false,
      "description": "无有效数值时的替代文本。"
    },
    "loading": {
      "type": "Loading | undefined",
      "required": false,
      "description": "标记等待状态，完成后由调用方恢复。"
    },
    "animated": {
      "type": "boolean | undefined",
      "required": false,
      "description": "启用数值变化动画。"
    },
    "duration": {
      "type": "number | undefined",
      "required": false,
      "description": "动画时长，单位毫秒。"
    },
    "formatter": {
      "type": "((value: string | number) => string) | undefined",
      "required": false,
      "description": "自定义数值展示，不改变原始值。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "trend": {
      "type": "\"up\" | \"down\" | \"flat\" | undefined",
      "required": false,
      "description": "标识趋势方向，与变化量分开传入。"
    },
    "change": {
      "type": "string | undefined",
      "required": false,
      "description": "展示的变化量，趋势方向单独由 trend 控制。"
    },
    "color": {
      "type": "string | undefined",
      "required": false,
      "description": "自定义 CSS 颜色，优先于语义色。"
    }
  },
  "events": [],
  "slots": [
    "footer",
    "loadingIcon",
    "prefix",
    "suffix",
    "title",
    "value"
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
    "class": "sgo-statistic",
    "bindings": {
      "aria-busy": "isLoading"
    },
    "children": [
      {
        "tag": "div",
        "class": "title",
        "condition": "title || $slots.title",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "title"
          }
        ]
      },
      {
        "tag": "div",
        "class": "value",
        "children": [
          {
            "tag": "SgoLoading",
            "class": "pending",
            "condition": "showLoading",
            "conditional": true,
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
          },
          {
            "tag": "div",
            "class": "figure",
            "children": [
              {
                "tag": "strong",
                "class": "placeholder",
                "condition": "missing",
                "conditional": true
              },
              {
                "tag": "template",
                "conditional": true,
                "children": [
                  {
                    "tag": "span",
                    "class": "prefix",
                    "condition": "prefix || $slots.prefix",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "prefix"
                      }
                    ]
                  },
                  {
                    "tag": "slot",
                    "name": "value",
                    "children": [
                      {
                        "tag": "SgoCountUp",
                        "condition": "animated && typeof value === 'number' && !formatter",
                        "conditional": true
                      },
                      {
                        "tag": "strong",
                        "conditional": true
                      }
                    ]
                  },
                  {
                    "tag": "span",
                    "class": "suffix",
                    "condition": "suffix || $slots.suffix",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "suffix"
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
        "tag": "div",
        "class": "foot",
        "condition": "change || $slots.footer",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "footer",
            "children": [
              {
                "tag": "component",
                "aria-hidden": "true",
                "condition": "trend",
                "is": "{ up: TrendingUp, down: TrendingDown, flat: Minus }[trend]",
                "conditional": true
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## statistic/StatAnimate
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoStatistic, SgoButton } from 'sgo-ui'
const orders = ref(975)
</script>
<template>
  <div class="orders">
    <SgoStatistic title="已完成项目" :value="orders" suffix="场" animated :duration="750" />
    <SgoButton variant="outlined" color="primary" @click="orders += 25">新增 25 场</SgoButton>
  </div>
</template>
<style scoped>
.orders {
  width: min(100%, 24rem);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
</style>
```
## statistic/StatBasic
```vue
<script setup lang="ts">
import { SgoStatistic } from 'sgo-ui'
</script>

<template>
  <SgoStatistic title="累计访问量" :value="128450" />
</template>
```
## statistic/StatCustom
```vue
<script setup lang="ts">
import { SgoStatistic } from 'sgo-ui'
function formatDuration(value: number | string) {
  const seconds = Number(value)
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((unit) => String(unit).padStart(2, '0'))
    .join(':')
}
</script>
<template>
  <div class="metrics">
    <SgoStatistic title="运行时长" :value="4215" :formatter="formatDuration" />
    <SgoStatistic title="已用存储" :value="68.2">
      <template #suffix><span style="color: var(--sgo-color-text-secondary)">/ 100 GB</span></template>
    </SgoStatistic>
  </div>
</template>
<style scoped>
.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  width: 100%;
  gap: 1.5rem 2rem;
}
</style>
```
## statistic/StatFormat
```vue
<script setup lang="ts">
import { SgoStatistic } from 'sgo-ui'
const amount = 12872.5
</script>
<template>
  <div class="metrics">
    <SgoStatistic title="人民币 · zh-CN" locale="zh-CN" :value="amount" :precision="2" prefix="¥" />
    <SgoStatistic title="欧元 · de-DE" locale="de-DE" :value="amount" :precision="2" suffix="€" />
    <SgoStatistic title="空格分组" animated group-separator=" " decimal-separator="," :value="amount" :precision="2" />
    <SgoStatistic title="不使用分组符" :value="amount" :precision="2" :use-grouping="false" />
  </div>
</template>
<style scoped>
.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  width: 100%;
  gap: 1.5rem 2rem;
}
</style>
```
## statistic/StatGroup
```vue
<script setup lang="ts">
import { SgoCard, SgoStatistic } from 'sgo-ui'
</script>
<template>
  <div class="metrics">
    <SgoCard>
      <SgoStatistic
        title="销售额"
        :value="32715.8"
        prefix="¥"
        :precision="2"
        trend="up"
        change="较昨日 +8.4%"
      />
    </SgoCard>
    <SgoCard>
      <SgoStatistic title="退款率" :value="1.3" suffix="%" trend="down" change="较昨日 −0.2%" />
    </SgoCard>
    <SgoCard>
      <SgoStatistic title="活跃门店" :value="36" suffix="家" trend="flat" change="与昨日持平" />
    </SgoCard>
  </div>
</template>
<style scoped>
.metrics {
  width: 100%;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12.5rem), 1fr));
  grid-auto-rows: 1fr;
}
</style>
```
## statistic/StatSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoStatistic, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoStatistic :size="size" title="活跃用户" :value="1276" suffix="人"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## statistic/StatState
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoStatistic, SgoSwitch } from 'sgo-ui'
const busy = ref(false)
</script>
<template>
  <div class="states">
    <SgoSwitch v-model="busy">模拟加载</SgoSwitch>
    <div class="values">
      <SgoStatistic title="预估收入" prefix="¥" :value="null" :loading="busy" />
      <SgoStatistic title="已提现" prefix="¥" :value="0" :precision="2" :loading="busy" />
      <SgoStatistic title="可用余额" prefix="¥" :value="3820" :precision="2" :loading="busy" />
    </div>
  </div>
</template>
<style scoped>
.states {
  width: 100%;
  display: grid;
  justify-items: start;
  gap: 1.25rem;
}
.values {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  gap: 1.5rem;
}
</style>
```
