# SgoSegmented · 0.1.0-alpha.5
切换少量互斥模式，例如日、周、月视图。
## 公开接口
```json
{
  "props": {
    "defaultValue": {
      "type": "RadioValue | undefined",
      "required": false,
      "description": "未绑定模型时的初始值，仅初始化时读取。后续变更请使用 v-model。"
    },
    "options": {
      "type": "readonly (Record<string, unknown> | RadioOption | RadioValue)[]",
      "required": true,
      "description": "选项数据源，自定义字段名通过 fieldNames 映射。"
    },
    "fieldNames": {
      "type": "Partial<Record<\"disabled\" | \"label\" | \"value\", string>> | undefined",
      "required": false,
      "description": "将标准字段名映射到业务数据中的实际键名。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止操作，省略时继承上层禁用状态。"
    },
    "name": {
      "type": "string | undefined",
      "required": false,
      "description": "提交表单时使用的字段名。"
    },
    "block": {
      "type": "boolean | undefined",
      "required": false,
      "description": "撑满可用宽度，优先于显式宽度。"
    },
    "orientation": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "排列方向，显式设置时优先于 vertical。"
    },
    "shape": {
      "type": "\"default\" | \"round\" | undefined",
      "required": false,
      "description": "round 用于胶囊形筛选项。"
    },
    "vertical": {
      "type": "boolean | undefined",
      "required": false,
      "description": "改为纵向排列。"
    },
    "modelValue": {
      "type": "RadioValue | null | undefined",
      "required": false,
      "description": "当前选项的值，未选择时使用 null。"
    }
  },
  "events": [
    "change",
    "update:modelValue"
  ],
  "slots": [
    "option",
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
    "tag": "div",
    "role": "radiogroup",
    "class": "sgo-segmented",
    "bindings": {
      "aria-orientation": "stacked?'vertical':'horizontal'",
      "aria-disabled": "control.disabled",
      "aria-required": "field?.required.value",
      "aria-invalid": "!!field?.error.value",
      "aria-describedby": "field?.description.value",
      "aria-labelledby": "field ? field.id+'-label':undefined"
    },
    "children": [
      {
        "tag": "label",
        "children": [
          {
            "tag": "input",
            "bindings": {
              "disabled": "control.disabled || o.disabled"
            }
          },
          {
            "tag": "span",
            "children": [
              {
                "tag": "slot",
                "name": "option",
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
  }
]
```
## segmented/MappedSegment
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from 'sgo-ui'

const channels = [
  { id: 101, title: '邮件' },
  { id: 205, title: '短信' },
  { id: 308, title: '站内信' }
]
const channelId = ref(101)
</script>

<template>
  <SgoSegmented v-model="channelId" :options="channels"
    :field-names="{ label: 'title', value: 'id' }" aria-label="通知渠道"/>
  <output>选中 ID <code>{{ channelId }}</code></output>
</template>
```
## segmented/SegmentCounts
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from 'sgo-ui'
const status = ref('待办')
const counts: Record<string, number> = { 待办: 8, 已完成: 24 }
</script>

<template>
  <SgoSegmented v-model="status" :options="Object.keys(counts)" aria-label="任务状态">
    <template #option="{ option, selected }">
      {{ option.label }}
      <span class="count" :class="{ active: selected }">{{ counts[option.label] }}</span>
    </template>
  </SgoSegmented>
</template>

<style scoped>
.count { padding:0 .4em; border-radius:1em; font-size:.85em; font-variant-numeric:tabular-nums }
.active { color:var(--sgo-color-text); background:var(--sgo-color-primary-bg) }
</style>
```
## segmented/SegmentDisabled
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from 'sgo-ui'
const mode = ref('草稿')
const options = [
  { label: '草稿', value: '草稿' },
  { label: '审核中', value: '审核中', disabled: true },
  { label: '已发布', value: '已发布' }
]
</script>

<template>
  <div class="examples">
    <div>
      <span>禁用单项</span>
      <SgoSegmented v-model="mode" :options="options" aria-label="禁用单项"/>
    </div>
    <div>
      <span>禁用整组</span>
      <SgoSegmented disabled model-value="审核中" :options="options" aria-label="禁用整组"/>
    </div>
  </div>
</template>

<style scoped>
.examples { display:grid; gap:1rem; min-width:0 }
.examples > div { display:flex; gap:.75rem; align-items:center; flex-wrap:wrap }
.examples > div > span { color:var(--sgo-color-text-secondary); font-size:.875rem }
</style>
```
## segmented/SegmentForm
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoForm, SgoFormItem, SgoSegmented } from 'sgo-ui'
const data = ref({ visibility: null as string | null })
const saved = ref('')
</script>

<template>
  <SgoForm :model="data" @submit="saved=data.visibility ?? ''" @reset="saved=''">
    <SgoFormItem label="可见范围" prop="visibility" required>
      <SgoSegmented v-model="data.visibility" name="visibility"
        :options="['仅自己','团队','公开']" @change="saved=''"/>
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">保存</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output v-if="saved">已保存 · {{ saved }}</output>
    </template>
  </SgoForm>
</template>
```
## segmented/SegmentSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSegmented, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref('周')
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoSegmented v-model="value" :options="['日','周','月']" :size="size" aria-label="统计周期"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## segmented/SegmentValues
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from 'sgo-ui'
const days = ref(7)
const options = [
  { label: '一周', value: 7 },
  { label: '两周', value: 14 },
  { label: '四周', value: 28 }
]
</script>

<template>
  <SgoSegmented v-model="days" :options="options" aria-label="统计周期"/>
  <output>最近 {{ days }} 天</output>
</template>
```
## segmented/Segmented
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from 'sgo-ui'
const view=ref('全部')
const options=['全部','未读','已读']
</script>

<template>
  <SgoSegmented v-model="view" :options="options" aria-label="阅读状态" />
  <output>当前选择 {{view}}</output>
</template>
```
## segmented/Vertical
```vue
<script setup lang="ts">
import { SgoSegmented } from 'sgo-ui'
const options=['按日','按周','按月']
</script>

<template>
  <SgoSegmented orientation="vertical" shape="round" default-value="按日" :options="options" aria-label="报表周期"/>
</template>
```
