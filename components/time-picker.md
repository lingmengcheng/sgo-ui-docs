# SgoTimePicker · 0.1.0-alpha.5
选择时分秒，默认绑定 HH:mm:ss，清空为 null。
## 公开接口
```json
{
  "props": {
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止操作，省略时继承上层禁用状态。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "variant": {
      "type": "SgoFieldVariant | undefined",
      "required": false,
      "description": "输入外观，省略时继承提供器，默认 outlined。"
    },
    "status": {
      "type": "SgoValidationStatus | undefined",
      "required": false,
      "description": "展示字段反馈。error 标记输入无效，FormItem 校验错误优先。"
    },
    "allowClear": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许清空，设置后优先于 clearable。"
    },
    "readonly": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许查看当前内容，禁止编辑。"
    },
    "placement": {
      "type": "\"topLeft\" | \"topRight\" | \"bottomLeft\" | \"bottomRight\" | undefined",
      "required": false,
      "description": "首选面板方向，空间不足时翻转。"
    },
    "open": {
      "type": "boolean | undefined",
      "required": false,
      "description": "受控面板状态，配合 v-model:open 接受开关请求。"
    },
    "defaultOpen": {
      "type": "boolean | undefined",
      "required": false,
      "description": "未绑定 open 时首次挂载展开。"
    },
    "clearable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提供清空当前值的入口。"
    },
    "placeholder": {
      "type": "string | undefined",
      "required": false,
      "description": "未输入或未选择时显示的提示。"
    },
    "required": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标记为必填，表单规则由 FormItem 管理。"
    },
    "min": {
      "type": "string | undefined",
      "required": false,
      "description": "可接受的下界，包含边界值。"
    },
    "max": {
      "type": "string | undefined",
      "required": false,
      "description": "可接受的上界，包含边界值。"
    },
    "showSeconds": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示秒列，时间值包含秒。"
    },
    "minuteStep": {
      "type": "number | undefined",
      "required": false,
      "description": "分钟列的间隔，非正整数或超出范围时按 1 处理。"
    },
    "secondStep": {
      "type": "number | undefined",
      "required": false,
      "description": "秒列的间隔，非正整数或超出范围时按 1 处理。"
    },
    "showNow": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示今天或当前时间入口，默认开启。"
    },
    "mode": {
      "type": "\"single\" | \"range\" | undefined",
      "required": false,
      "description": "单个时间或同一天内的起止时间。"
    },
    "defaultTime": {
      "type": "string | undefined",
      "required": false,
      "description": "空值时面板初始时间，不自动提交。"
    },
    "disabledHours": {
      "type": "(() => number[]) | undefined",
      "required": false,
      "description": "返回禁止选择的小时列表。"
    },
    "disabledMinutes": {
      "type": "((hour: number) => number[]) | undefined",
      "required": false,
      "description": "按已选小时返回禁用分钟。"
    },
    "disabledSeconds": {
      "type": "((hour: number, minute: number) => number[]) | undefined",
      "required": false,
      "description": "按已选时分返回禁用秒。"
    },
    "modelValue": {
      "type": "string | string[] | null | undefined",
      "required": false,
      "description": "本地时间 HH:mm:ss，隐藏秒时为 HH:mm，范围使用两个时间字符串，清空为 null。"
    }
  },
  "events": [
    "change",
    "clear",
    "update:modelValue",
    "update:open",
    "visible-change"
  ],
  "slots": [],
  "members": [
    "blur",
    "clear",
    "close",
    "focus"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "DateTimePanel"
  }
]
```
## time-picker/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTimePicker } from 'sgo-ui'
const value = ref<string | null>(null)
</script>

<template>
  <SgoTimePicker v-model="value" aria-label="时间选择" />
  <output>{{ value ?? '尚未选择' }}</output>
</template>
```
## time-picker/Blocked
```vue
<script setup lang="ts">
import { SgoTimePicker } from 'sgo-ui'
import { ref } from 'vue'
const time = ref<string | null>(null)
</script>
<template>
  <SgoTimePicker
    v-model="time"
    default-time="11:30:00"
    :disabled-hours="() => [12, 13]"
    :disabled-minutes="(h) => (h === 11 ? [31, 32, 33] : [])"
    :disabled-seconds="(h, m) => (h === 11 && m === 30 ? [1, 2, 3] : [])"
    aria-label="预约时间"
  />
</template>
```
## time-picker/ControlledPanel
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTimePicker, SgoButton } from 'sgo-ui'
const open = ref(false)
</script>
<template>
  <SgoButton @click="open = true">打开面板</SgoButton>
  <SgoTimePicker v-model:open="open" placement="topRight" :show-now="false" :allow-clear="false" aria-label="预约时间" />
  <output>{{ open ? '已展开' : '已关闭' }}</output>
</template>
```
## time-picker/Limit
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTimePicker } from 'sgo-ui'
const value = ref<string | null>('09:30:15')
</script>

<template>
  <SgoTimePicker v-model="value" aria-label="时间选择" min="09:00:00" max="18:00:00" :second-step="15" />
</template>
```
## time-picker/Minute
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTimePicker } from 'sgo-ui'
const value = ref<string | null>('09:30')
</script>

<template>
  <SgoTimePicker v-model="value" aria-label="时间选择" :show-seconds="false" :minute-step="15" />
</template>
```
## time-picker/Range
```vue
<script setup lang="ts">
import { SgoTimePicker } from 'sgo-ui'
import { ref } from 'vue'
const period = ref<string[] | null>(['09:00', '11:30'])
</script>
<template>
  <SgoTimePicker
    v-model="period"
    mode="range"
    :show-seconds="false"
    :minute-step="15"
    aria-label="会议时段"
  />
  <output>{{ period?.join(' 至 ') }}</output>
</template>
```
## time-picker/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTimePicker, SgoRadioGroup, SgoRadio, type SgoSize } from 'sgo-ui'
const value = ref<string | null>('09:30:15')
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div style="width: 100%">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(text, key) in sizes" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  </div>
  <SgoTimePicker v-model="value" aria-label="时间选择" :size="size" />
</template>
```
## time-picker/States
```vue
<script setup lang="ts">
import { SgoTimePicker } from 'sgo-ui'
</script>
<template>
  <label>
    只读
    <SgoTimePicker readonly model-value="09:30:00" />
  </label>
  <label>
    禁用
    <SgoTimePicker disabled model-value="16:15:00" />
  </label>
</template>
```
