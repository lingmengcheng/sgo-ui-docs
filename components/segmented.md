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
      "description": "撑满可用宽度，横向时平均分配空间。内容过长时保留文字并允许滚动。"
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
    "default",
    "option"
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
      "aria-orientation": "stacked ? 'vertical' : 'horizontal'",
      "aria-disabled": "control.disabled",
      "aria-required": "field?.required.value",
      "aria-invalid": "!!field?.error.value",
      "aria-describedby": "field?.description.value",
      "aria-labelledby": "field ? field.id + '-label' : undefined"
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
            "class": "sgo-segmented__item",
            "children": [
              {
                "tag": "i",
                "aria-hidden": "true",
                "class": "sgo-segmented__thumb",
                "condition": "model === o.value",
                "conditional": true
              },
              {
                "tag": "span",
                "class": "sgo-segmented__caption",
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
  }
]
```
## segmented/Appearance
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { AlignCenter, AlignLeft, AlignRight } from '@lucide/vue'
import { SgoSegmented } from 'sgo-ui'

const align = ref<'left' | 'center' | 'right'>('center')
const options = [
  { label: '左对齐', value: 'left', icon: AlignLeft },
  { label: '居中', value: 'center', icon: AlignCenter },
  { label: '右对齐', value: 'right', icon: AlignRight },
]
</script>

<template>
  <div class="alignment">
    <SgoSegmented v-model="align" shape="round" :options="options" aria-label="文本对齐">
      <template #option="{ option }">
        <component
          :is="options.find((item) => item.value === option.value)?.icon"
          :size="16"
          aria-hidden="true"
        />
        <span class="sgo-sr-only">{{ option.label }}</span>
      </template>
    </SgoSegmented>
    <p :style="{ textAlign: align }">
      <strong>春季新品发布会</strong>
      <small>品牌设计 · 视觉提案</small>
    </p>
  </div>
</template>

<style scoped>
.alignment {
  width: min(100%, 24rem);
  text-align: center;
}
p {
  margin: 12px 0 0;
  padding: 12px;
  background: var(--sgo-color-bg-container);
  border-radius: var(--sgo-border-radius);
  font-size: 14px;
}
small {
  display: block;
  margin-top: 6px;
  color: var(--sgo-color-text-secondary);
  font-size: 12px;
}
</style>
```
## segmented/Block
```vue
<script setup lang="ts">
import { SgoSegmented } from 'sgo-ui'
</script>

<template>
  <SgoSegmented block default-value="全部" :options="['全部', '待处理', '已完成']" aria-label="任务进度" />
</template>
```
## segmented/MappedSegment
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from 'sgo-ui'

const channels = [
  { id: 101, title: '邮件' },
  { id: 205, title: '短信' },
  { id: 308, title: '站内信' },
]
const channelId = ref(101)
</script>

<template>
  <div class="value-preview">
    <SgoSegmented
      v-model="channelId"
      :options="channels"
      :field-names="{ label: 'title', value: 'id' }"
      aria-label="通知渠道"
    />
    <output
      >选中 ID <code>{{ channelId }}</code></output
    >
  </div>
</template>

<style scoped>
.value-preview {
  display: grid;
  justify-items: center;
  gap: 0.75rem;
  max-width: 100%;
}
output {
  color: var(--sgo-color-text-secondary);
  font-size: 0.875rem;
}
code {
  color: var(--sgo-color-primary-text);
  font-variant-numeric: tabular-nums;
}
</style>
```
## segmented/SegmentCounts
```vue
<script setup lang="ts">
import { computed, ref } from 'vue'
import { SgoSegmented } from 'sgo-ui'

const tasks = [
  { title: '确认主视觉', done: true },
  { title: '校对邀请函', done: false },
  { title: '导出海报', done: false },
]
const done = ref(false)
const choices = [
  { label: '待办', value: false },
  { label: '已完成', value: true },
]
const visible = computed(() => tasks.filter((task) => task.done === done.value))
</script>

<template>
  <div class="tasks">
    <SgoSegmented v-model="done" :options="choices" aria-label="任务状态">
      <template #option="{ option, selected }">
        {{ option.label }}
        <span class="count" :class="{ active: selected }">{{
          tasks.filter((task) => task.done === option.value).length
        }}</span>
      </template>
    </SgoSegmented>
    <ul aria-live="polite">
      <li v-for="task in visible" :key="task.title">{{ task.title }}</li>
    </ul>
  </div>
</template>

<style scoped>
.tasks {
  width: min(100%, 22rem);
  display: grid;
  justify-items: center;
  gap: 12px;
}
.count {
  padding: 0 0.4em;
  border-radius: 1em;
  background: var(--sgo-color-fill-secondary);
  font-size: 0.85em;
  font-variant-numeric: tabular-nums;
}
.active {
  background: var(--sgo-color-primary-bg);
}
ul {
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  min-height: 76px;
}
li {
  display: flex;
  gap: 10px;
  align-items: center;
  min-height: 38px;
  border-top: 1px solid var(--sgo-color-border-secondary);
  font-size: 14px;
}
li::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--sgo-color-primary);
}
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
  { label: '已发布', value: '已发布' },
]
</script>

<template>
  <div class="examples">
    <div>
      <span>禁用单项</span>
      <SgoSegmented v-model="mode" :options="options" aria-label="禁用单项" />
    </div>
    <div>
      <span>禁用整组</span>
      <SgoSegmented disabled model-value="审核中" :options="options" aria-label="禁用整组" />
    </div>
  </div>
</template>

<style scoped>
.examples {
  display: grid;
  gap: 1rem;
  min-width: 0;
}
.examples > div {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem;
  align-items: center;
}
.examples > div > span {
  color: var(--sgo-color-text-secondary);
  font-size: 0.875rem;
}
@media (max-width: 480px) {
  .examples > div {
    grid-template-columns: 1fr;
    gap: 0.4rem;
    justify-items: start;
  }
}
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
  <SgoForm class="visibility" :model="data" @submit="saved = data.visibility ?? ''" @reset="saved = ''">
    <SgoFormItem label="可见范围" prop="visibility" required>
      <SgoSegmented
        block
        v-model="data.visibility"
        name="visibility"
        :options="['仅自己', '团队', '公开']"
        @change="saved = ''"
      />
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">保存</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output v-if="saved">已保存 · {{ saved }}</output>
    </template>
  </SgoForm>
</template>

<style scoped>
.visibility {
  width: min(100%, 22rem);
}
</style>
```
## segmented/SegmentSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSegmented, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref('本周')
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoSegmented v-model="value" :options="['今日', '本周', '本月']" :size="size" aria-label="统计周期" />
    </div>
  </div>
</template>

<style scoped>
.size-demo {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  gap: 1rem;
  max-width: 100%;
}
.sample {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  width: 100%;
  min-height: 2.5rem;
}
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
  { label: '四周', value: 28 },
]
</script>

<template>
  <div class="value-preview">
    <SgoSegmented v-model="days" :options="options" aria-label="统计周期" />
    <output
      >最近 <code>{{ days }}</code> 天</output
    >
  </div>
</template>

<style scoped>
.value-preview {
  display: grid;
  justify-items: center;
  gap: 0.75rem;
  max-width: 100%;
}
output {
  color: var(--sgo-color-text-secondary);
  font-size: 0.875rem;
}
code {
  color: var(--sgo-color-primary-text);
  font-variant-numeric: tabular-nums;
}
</style>
```
## segmented/Segmented
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from 'sgo-ui'

const period = ref('本周')
</script>

<template>
  <SgoSegmented v-model="period" :options="['今日', '本周', '本月', '全年']" aria-label="统计周期" />
</template>
```
## segmented/Vertical
```vue
<script setup lang="ts">
import { SgoSegmented } from 'sgo-ui'
const options = ['按日', '按周', '按月']
</script>

<template>
  <SgoSegmented
    orientation="vertical"
    default-value="按日"
    :options="options"
    aria-label="报表周期"
  />
</template>
```
## segmented/Views
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { LayoutGrid, List, FileText, Image, Film } from '@lucide/vue'
import { SgoSegmented } from 'sgo-ui'

const view = ref('列表')
const files = [
  { name: '品牌手册', type: 'PDF', icon: FileText },
  { name: '发布会海报', type: 'PNG', icon: Image },
  { name: '产品短片', type: 'MP4', icon: Film },
]
</script>

<template>
  <div class="library">
    <header>
      <strong>项目文件</strong>
      <SgoSegmented v-model="view" :options="['列表', '网格']" aria-label="文件视图">
        <template #option="{ option }">
          <component :is="option.value === '列表' ? List : LayoutGrid" :size="16" aria-hidden="true" />
          {{ option.label }}
        </template>
      </SgoSegmented>
    </header>
    <ul :class="{ grid: view === '网格' }">
      <li v-for="file in files" :key="file.name">
        <component :is="file.icon" :size="view === '列表' ? 18 : 28" aria-hidden="true" />
        {{ file.name }}
        <small>{{ file.type }}</small>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.library {
  width: min(100%, 32rem);
  font-size: var(--sgo-font-size-md);
}
header,
li {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
header {
  justify-content: space-between;
}
ul {
  padding: 0;
  margin: 1rem 0 0;
  min-height: 9rem;
  list-style: none;
}
li {
  padding: 12px 0;
  border-top: 1px solid var(--sgo-color-border-secondary);
  min-height: 48px;
}
li svg {
  color: var(--sgo-color-primary-text);
}
small {
  margin-inline-start: auto;
  color: var(--sgo-color-text-secondary);
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.grid li {
  flex-direction: column;
  justify-content: center;
  padding: 12px 4px;
  text-align: center;
  overflow-wrap: anywhere;
  background: var(--sgo-color-fill-tertiary);
  border: 0;
  border-radius: var(--sgo-border-radius);
}
.grid small {
  margin: 0;
}
</style>
```
