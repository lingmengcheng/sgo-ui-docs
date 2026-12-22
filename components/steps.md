# SgoSteps · 0.1.0-alpha.5
展示有序流程的当前进度，步骤由业务状态推进。
## 公开接口
```json
{
  "props": {
    "items": {
      "type": "readonly StepItem[]",
      "required": true,
      "description": "按展示顺序提供的数据列表。"
    },
    "direction": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "内容排列方向。"
    },
    "orientation": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "主轴方向，优先于 direction。"
    },
    "modelValue": {
      "type": "number | undefined",
      "required": false,
      "description": "当前步骤下标，从 0 开始。"
    },
    "current": {
      "type": "number | undefined",
      "required": false,
      "description": "当前步骤编号，优先于 modelValue，包含 initial 偏移。"
    },
    "initial": {
      "type": "number | undefined",
      "required": false,
      "description": "首个步骤的编号，默认从零开始。"
    },
    "variant": {
      "type": "\"outlined\" | \"filled\" | undefined",
      "required": false,
      "description": "步骤标记的填充方式。"
    },
    "simple": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用简化外观。"
    },
    "alignCenter": {
      "type": "boolean | undefined",
      "required": false,
      "description": "让步骤说明相对节点居中。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "label": {
      "type": "string | undefined",
      "required": false,
      "description": "步骤列表的无障碍名称。"
    },
    "dot": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用圆点替代步骤序号。"
    },
    "status": {
      "type": "\"error\" | \"finish\" | \"wait\" | \"process\" | undefined",
      "required": false,
      "description": "语义状态，影响当前项的视觉反馈。"
    }
  },
  "events": [],
  "slots": [
    "description",
    "icon",
    "title"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "ol",
    "class": "sgo-steps",
    "bindings": {
      "aria-label": "label || locale.navigation?.steps || zhCN.navigation!.steps"
    },
    "children": [
      {
        "tag": "li",
        "bindings": {
          "aria-current": "isCurrent(i) ? 'step' : undefined"
        },
        "children": [
          {
            "tag": "div",
            "children": [
              {
                "tag": "span",
                "class": "mark",
                "children": [
                  {
                    "tag": "slot",
                    "name": "icon",
                    "children": [
                      {
                        "tag": "template",
                        "condition": "!dot",
                        "conditional": true,
                        "children": [
                          {
                            "tag": "Check",
                            "aria-hidden": "true",
                            "condition": "state(i) === 'finish'",
                            "conditional": true
                          },
                          {
                            "tag": "X",
                            "aria-hidden": "true",
                            "condition": "state(i) === 'error'",
                            "conditional": true
                          },
                          {
                            "tag": "template",
                            "conditional": true
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "span",
                "class": "copy",
                "children": [
                  {
                    "tag": "slot",
                    "name": "title"
                  },
                  {
                    "tag": "small",
                    "condition": "item.description || $slots.description",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "description"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "tag": "ChevronRight",
            "class": "separator",
            "aria-hidden": "true",
            "condition": "simple && (orientation ?? direction) !== 'vertical' && i < items.length - 1",
            "conditional": true
          }
        ]
      }
    ]
  }
]
```
## steps/StepsAlign
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSteps, SgoSwitch } from 'sgo-ui'
const centered = ref(true)
const items = [
  { title: '提交申请', description: '周一 09:00' },
  { title: '部门审核', description: '等待审批' },
  { title: '归档', description: '自动归档' },
]
</script>

<template>
  <SgoSwitch v-model="centered">居中对齐</SgoSwitch>
  <SgoSteps :items="items" :model-value="1" :align-center="centered" />
</template>
```
## steps/StepsBasic
```vue
<script setup lang="ts">
import { SgoSteps } from 'sgo-ui'
const items = [{ title: '填写信息' }, { title: '确认列表' }, { title: '完成' }]
</script>

<template>
  <SgoSteps :items="items" :model-value="1" />
</template>
```
## steps/StepsChange
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSteps, SgoButton } from 'sgo-ui'
const items = [{ title: '填写资料' }, { title: '核对信息' }, { title: '提交申请' }]
const step = ref(0)
</script>

<template>
  <div class="workflow">
    <SgoSteps :current="step" variant="outlined" :items="items" />
    <div class="actions">
      <span role="status">{{ step === items.length ? '申请已提交' : '第 ' + (step + 1) + ' 步，共 3 步' }}</span>
      <SgoButton v-if="step === items.length" @click="step = 0">重新开始</SgoButton>
      <template v-else>
        <SgoButton :disabled="step === 0" @click="step--">上一步</SgoButton>
        <SgoButton color="primary" variant="solid" @click="step++">
          {{ step === items.length - 1 ? '提交' : '下一步' }}
        </SgoButton>
      </template>
    </div>
  </div>
</template>

<style scoped>
.workflow { width: 100% }
.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: .75rem;
  margin-top: 1.5rem;
}
.actions span { font-size: .875rem; color: var(--sgo-color-text-secondary) }
@media (max-width: 540px) {
  .actions span { width: 100%; text-align: center }
}
</style>
```
## steps/StepsDot
```vue
<script setup lang="ts">
import { SgoSteps } from 'sgo-ui'
const items = [
  { title: '已列表', description: '09:30' },
  { title: '设备就绪', description: '10:20' },
  { title: '项目中', description: '11:00' },
  { title: '可编辑表格', description: '待结束' },
]
</script>

<template>
  <SgoSteps dot :items="items" :model-value="2" />
</template>
```
## steps/StepsError
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSteps, SgoButton } from 'sgo-ui'
const failed = ref(true)
const items = [{ title: '生成报表' }, { title: '上传文件' }, { title: '发送通知' }]
</script>

<template>
  <SgoSteps :items="items" :model-value="failed ? 1 : 3" :status="failed ? 'error' : undefined" />
  <div class="result">
    <span role="status">{{ failed ? '上传超时，请重试' : '报表已发送' }}</span>
    <SgoButton @click="failed = !failed">{{ failed ? '重新上传' : '重置示例' }}</SgoButton>
  </div>
</template>

<style scoped>
.result { width: 100%; display: flex; flex-wrap: wrap; gap: .75rem; align-items: center;
  justify-content: center; margin-top: .5rem; font-size: .875rem; color: var(--sgo-color-text-secondary) }
</style>
```
## steps/StepsIcons
```vue
<script setup lang="ts">
import { SgoSteps } from 'sgo-ui'
const items = [{ title: '填写资料' }, { title: '确认信息' }, { title: '提交申请' }]
import { Pencil, ClipboardCheck, Send } from '@lucide/vue'
const icons = [Pencil, ClipboardCheck, Send]
</script>
<template>
  <SgoSteps :items="items" :model-value="1">
    <template #icon="{ index }"><component :is="icons[index]" aria-hidden="true" /></template>
    <template #description="{ index }">{{ ['已保存', '请核对', '待提交'][index] }}</template>
  </SgoSteps>
</template>
```
## steps/StepsLayout
```vue
<script setup lang="ts">
import { SgoSteps } from 'sgo-ui'
const items = [{ title: '填写资料' }, { title: '确认信息' }, { title: '提交申请' }]
</script>
<template>
  <SgoSteps :items="items" :model-value="1" simple />
</template>
```
## steps/StepsSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSteps, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoSteps :size="size" :items="[{title:'填写资料'},{title:'确认信息'},{title:'提交申请'}]" :model-value="1"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## steps/StepsVertical
```vue
<script setup lang="ts">
import { SgoSteps } from 'sgo-ui'
</script>

<template>
  <SgoSteps
    orientation="vertical"
    :model-value="1"
    :items="[
      { title: '已读取文件', description: '共 120 行' },
      { title: '校验数据', description: '正在检查必填字段和重复记录' },
      { title: '导入数据', description: '校验通过后自动开始' },
    ]"
  />
</template>
```
