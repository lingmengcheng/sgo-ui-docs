# SgoDateTimePicker · 0.1.0-alpha.5
选择本地日期时间，默认包含秒，不自动转换时区。
## 公开接口
```json
{
  "props": {
    "placement": {
      "type": "\"topLeft\" | \"topRight\" | \"bottomLeft\" | \"bottomRight\" | undefined",
      "required": false,
      "description": "首选面板方向，空间不足时翻转。"
    },
    "showNow": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示今天或当前时间入口，默认开启。"
    },
    "allowClear": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许清空，设置后优先于 clearable。"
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
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止操作，省略时继承上层禁用状态。"
    },
    "readonly": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许查看当前内容，禁止编辑。"
    },
    "clearable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提供清空当前值的入口。"
    },
    "required": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标记为必填，表单规则由 FormItem 管理。"
    },
    "placeholder": {
      "type": "string | undefined",
      "required": false,
      "description": "未输入或未选择时显示的提示。"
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
    "disabledDate": {
      "type": "((date: Date) => boolean) | undefined",
      "required": false,
      "description": "返回 true 时禁止选择该本地日期。"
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
    "firstDayOfWeek": {
      "type": "0 | 1 | undefined",
      "required": false,
      "description": "日历每周起始日，0 为周日，1 为周一。"
    },
    "disabledHours": {
      "type": "(() => number[]) | undefined",
      "required": false,
      "description": "禁用小时，范围两端均生效。"
    },
    "disabledMinutes": {
      "type": "((hour: number) => number[]) | undefined",
      "required": false,
      "description": "按当前小时禁用分钟。"
    },
    "disabledSeconds": {
      "type": "((hour: number, minute: number) => number[]) | undefined",
      "required": false,
      "description": "按当前时分禁用秒。"
    },
    "format": {
      "type": "((value: string) => string) | undefined",
      "required": false,
      "description": "自定义输入框文案，绑定值仍为本地时间。"
    },
    "mode": {
      "type": "\"single\" | \"range\" | undefined",
      "required": false,
      "description": "选择一个日期时间，或跨日的起止日期时间。"
    },
    "modelValue": {
      "type": "string | string[] | null | undefined",
      "required": false,
      "description": "本地日期时间字符串，秒列隐藏时精确到分钟，清空为 null。"
    }
  },
  "events": [
    "change",
    "clear",
    "update:modelValue",
    "update:open",
    "visible-change"
  ],
  "slots": [
    "shortcuts"
  ],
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
    "tag": "DateTimePanel",
    "children": [
      {
        "tag": "template",
        "condition": "$slots.shortcuts",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "shortcuts"
          }
        ]
      }
    ]
  }
]
```
## datetime-picker/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDateTimePicker } from 'sgo-ui'
const value = ref<string | null>(null)
</script>

<template>
  <SgoDateTimePicker v-model="value" aria-label="日期时间选择" />
  <output>{{ value ?? '尚未选择' }}</output>
</template>
```
## datetime-picker/ControlledPanel
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDateTimePicker, SgoButton } from 'sgo-ui'
const open = ref(false)
</script>
<template>
  <SgoButton @click="open = true">打开面板</SgoButton>
  <SgoDateTimePicker v-model:open="open" placement="topRight" :show-now="false" :allow-clear="false" aria-label="预约时间" />
  <output>{{ open ? '已展开' : '已关闭' }}</output>
</template>
```
## datetime-picker/Limit
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDateTimePicker } from 'sgo-ui'
const value = ref<string | null>('2026-12-14 09:30:00')
</script>

<template>
  <SgoDateTimePicker
    v-model="value"
    aria-label="日期时间选择"
    min="2026-12-14 09:00:00"
    max="2026-12-15 17:30:00"
  />
</template>
```
## datetime-picker/Minute
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoDateTimePicker } from 'sgo-ui'
const value = ref<string | null>('2026-12-14 09:30')
</script>

<template>
  <SgoDateTimePicker v-model="value" aria-label="日期时间选择" :show-seconds="false" :minute-step="30" :disabled-hours="()=>[12,13]" :format="v=>v.replaceAll('-', '/')">
    <template #shortcuts="{pick}">
      <SgoButton variant="text" @click="pick('2026-12-14 14:00')">14 日下午首场</SgoButton>
    </template>
  </SgoDateTimePicker>
</template>
```
## datetime-picker/Range
```vue
<script setup lang="ts">
import { SgoDateTimePicker } from 'sgo-ui'
import { ref } from 'vue'
const period = ref<string[] | null>(['2026-12-14 09:00', '2026-12-16 18:00'])
</script>
<template>
  <SgoDateTimePicker
    v-model="period"
    mode="range"
    :show-seconds="false"
    :minute-step="15"
    aria-label="活动起止时间"
  />
</template>
```
## datetime-picker/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDateTimePicker, SgoRadioGroup, SgoRadio, type SgoSize } from 'sgo-ui'
const value = ref<string | null>('2026-12-14 09:30:00')
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div style="width: 100%">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(text, key) in sizes" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  </div>
  <SgoDateTimePicker v-model="value" aria-label="日期时间选择" :size="size" />
</template>
```
