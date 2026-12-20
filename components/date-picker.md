# SgoDatePicker · 0.1.0-alpha.5
选择本地日期，绑定 YYYY-MM-DD 字符串，清空为 null。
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
    "showNow": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示今天或当前时间入口，默认开启。"
    },
    "disabledDate": {
      "type": "((date: Date) => boolean) | undefined",
      "required": false,
      "description": "返回 true 时禁止选择该本地日期。"
    },
    "firstDayOfWeek": {
      "type": "0 | 1 | undefined",
      "required": false,
      "description": "日历每周起始日，0 为周日，1 为周一。"
    },
    "type": {
      "type": "\"date\" | \"week\" | \"month\" | \"year\" | \"quarter\" | undefined",
      "required": false,
      "description": "周按 ISO 周一开始，绑定 YYYY-Www。日期粒度，控制面板和绑定值格式，可与选择模式自由组合。"
    },
    "mode": {
      "type": "\"multiple\" | \"single\" | \"range\" | undefined",
      "required": false,
      "description": "单日、日期范围或多日期。"
    },
    "format": {
      "type": "string | undefined",
      "required": false,
      "description": "仅改变输入框展示，周支持 YYYY 和 ww，其他粒度支持 YYYY、MM、DD 和 Q。"
    },
    "defaultDate": {
      "type": "string | undefined",
      "required": false,
      "description": "空值时打开的日历日期，不会写入模型。"
    },
    "rangeSeparator": {
      "type": "string | undefined",
      "required": false,
      "description": "范围的显示分隔符。"
    },
    "limit": {
      "type": "number | undefined",
      "required": false,
      "description": "多选数量上限，省略时不限。"
    },
    "shortcuts": {
      "type": "readonly { label: string; value: string | string[] | (() => string | string[]); }[] | undefined",
      "required": false,
      "description": "快捷选项，支持静态值或点击时计算日期。"
    },
    "modelValue": {
      "type": "string | string[] | null | undefined",
      "required": false,
      "description": "按粒度绑定 YYYY-MM-DD、YYYY-MM、YYYY-Qn 或 YYYY，范围与多选绑定日期字符串数组，清空为 null。"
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
    "cell"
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
        "condition": "shortcuts?.length",
        "conditional": true,
        "children": [
          {
            "tag": "button"
          }
        ]
      },
      {
        "tag": "template",
        "condition": "$slots.cell",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "cell"
          }
        ]
      },
      {
        "tag": "template",
        "condition": "mode !== 'single'",
        "conditional": true,
        "children": [
          {
            "tag": "span",
            "role": "status"
          }
        ]
      },
      {
        "tag": "template",
        "condition": "mode === 'multiple'",
        "conditional": true,
        "children": [
          {
            "tag": "SgoButton",
            "bindings": {
              "disabled": "!(allowClear ?? clearable) && !draft.length"
            }
          }
        ]
      }
    ]
  }
]
```
## date-picker/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from 'sgo-ui'
const value = ref<string | null>(null)
</script>

<template>
  <SgoDatePicker v-model="value" aria-label="日期选择" />
  <output>{{ value ?? '尚未选择' }}</output>
</template>
```
## date-picker/Cell
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from 'sgo-ui'
const value = ref<string | null>(null)
const meetings = ['2026-12-04', '2026-12-15', '2026-12-22']
</script>
<template>
  <SgoDatePicker v-model="value" default-date="2026-12-01" aria-label="选择日期">
    <template #cell="{ date, value, selected }">
      <span :class="{ meeting: meetings.includes(value), selected }">{{ date.getDate() }}</span>
    </template>
  </SgoDatePicker>
  <output aria-live="polite">{{ value || '尚未选择' }}</output>
</template>
<style scoped>
.meeting {
  position: relative;
}
.meeting::after {
  content: '';
  position: absolute;
  bottom: -0.35em;
  left: 50%;
  transform: translateX(-50%);
  width: 0.28em;
  height: 0.28em;
  border-radius: 50%;
  background: var(--sgo-color-primary);
}
.meeting.selected::after {
  background: currentColor;
}
</style>
```
## date-picker/ControlledPanel
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker, SgoButton } from 'sgo-ui'
const open = ref(false)
</script>
<template>
  <SgoButton @click="open = true">打开面板</SgoButton>
  <SgoDatePicker v-model:open="open" placement="topRight" :show-now="false" :allow-clear="false" aria-label="预约时间" />
  <output>{{ open ? '已展开' : '已关闭' }}</output>
</template>
```
## date-picker/Format
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from 'sgo-ui'
const value = ref<string | null>('2026-12-14')
</script>
<template>
  <SgoDatePicker v-model="value" format="YYYY年MM月DD日" width="15rem" aria-label="选择日期"></SgoDatePicker>
  <output aria-live="polite">{{ value || '尚未选择' }}</output>
</template>
```
## date-picker/Limit
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from 'sgo-ui'
const value = ref<string | null>('2026-12-14')
</script>

<template>
  <SgoDatePicker v-model="value" aria-label="日期选择" min="2026-12-10" max="2026-12-20" />
</template>
```
## date-picker/MonthRange
```vue
<script setup lang="ts">
import { SgoDatePicker } from 'sgo-ui'
import { ref } from 'vue'
const months = ref<string[] | null>(['2026-03', '2026-07'])
</script>
<template>
  <SgoDatePicker v-model="months" type="month" mode="range" aria-label="统计月份" />
  <output>{{ months?.join(' 至 ') }}</output>
</template>
```
## date-picker/Multiple
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from 'sgo-ui'
const value = ref<string[] | null>(null)
</script>
<template>
  <SgoDatePicker
    v-model="value"
    mode="multiple"
    :limit="3"
    default-date="2026-12-01"
    aria-label="选择日期集合"
  ></SgoDatePicker>
  <output aria-live="polite">{{ value?.join('、') || '尚未选择' }}</output>
</template>
```
## date-picker/Periods
```vue
<script setup lang="ts">
import { SgoDatePicker } from 'sgo-ui'
import { ref } from 'vue'
const items = ref<{ type: 'week' | 'year' | 'month' | 'quarter'; value: string | null; label: string }[]>([
  { type: 'week', label: '周', value: '2026-W51' },
  { type: 'month', label: '年月', value: '2026-12' },
  { type: 'quarter', label: '季度', value: '2026-Q4' },
  { type: 'year', label: '年份', value: '2026' },
])
</script>
<template>
  <div v-for="item in items" :key="item.type" class="period">
    <label :for="item.type">{{ item.label }}</label>
    <SgoDatePicker :id="item.type" v-model="item.value" :type="item.type" width="10rem" />
  </div>
</template>
<style scoped>
.period {
  display: grid;
  gap: 0.4rem;
  font-size: var(--sgo-font-size-md);
}
</style>
```
## date-picker/Quick
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from 'sgo-ui'
const value = ref<string[] | null>(null)
function day(offset: number) {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}
const shortcuts = [7, 30, 90].map((count) => ({
  label: '近' + count + '天',
  value: () => [day(1 - count), day(0)],
}))
</script>
<template>
  <SgoDatePicker
    v-model="value"
    mode="range"
    :shortcuts="shortcuts"
    aria-label="选择日期集合"
  ></SgoDatePicker>
  <output aria-live="polite">{{ value?.join('、') || '尚未选择' }}</output>
</template>
```
## date-picker/Range
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from 'sgo-ui'
const value = ref<string[] | null>(null)
</script>
<template>
  <SgoDatePicker
    v-model="value"
    mode="range"
    default-date="2026-12-01"
    range-separator=" 至 "
    aria-label="选择日期集合"
  ></SgoDatePicker>
  <output aria-live="polite">{{ value?.join('、') || '尚未选择' }}</output>
</template>
```
## date-picker/Required
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker, SgoForm, SgoFormItem, SgoButton } from 'sgo-ui'
const data = ref({ period: null as string[] | null })
const saved = ref(false)
</script>
<template>
  <SgoForm :model="data" @submit="saved = true" @reset="saved = false">
    <SgoFormItem label="出差日期" prop="period" required>
      <SgoDatePicker v-model="data.period" mode="range" @change="saved = false" />
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">保存</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output role="status">{{ saved ? '已保存' : '' }}</output>
    </template>
  </SgoForm>
</template>
```
## date-picker/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker, SgoRadioGroup, SgoRadio, type SgoSize } from 'sgo-ui'
const value = ref<string | null>('2026-12-14')
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div style="width: 100%">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(text, key) in sizes" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  </div>
  <SgoDatePicker v-model="value" aria-label="日期选择" :size="size" />
</template>
```
## date-picker/States
```vue
<script setup lang="ts">
import { SgoDatePicker } from 'sgo-ui'
</script>
<template>
  <label>
    只读
    <SgoDatePicker readonly model-value="2026-12-14" />
  </label>
  <label>
    禁用
    <SgoDatePicker disabled model-value="2026-12-14" />
  </label>
</template>
```
## date-picker/Workday
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from 'sgo-ui'
const value = ref<string | null>('2026-12-14')
</script>

<template>
  <SgoDatePicker
    v-model="value"
    aria-label="日期选择"
    :first-day-of-week="0"
    :disabled-date="(d) => [0, 6].includes(d.getDay())"
  />
</template>
```
