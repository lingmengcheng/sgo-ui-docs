# SgoCheckboxGroup · 0.1.0-alpha.5
多选少量可见选项，绑定选中值数组。
## 公开接口
```json
{
  "props": {
    "options": {
      "type": "readonly (Record<string, unknown> | RadioOption | RadioValue)[] | undefined",
      "required": false,
      "description": "选项数据源，自定义字段名通过 fieldNames 映射。"
    },
    "fieldNames": {
      "type": "Partial<Record<\"disabled\" | \"label\" | \"value\", string>> | undefined",
      "required": false,
      "description": "将标准字段名映射到业务数据中的实际键名。"
    },
    "name": {
      "type": "string | undefined",
      "required": false,
      "description": "提交表单时使用的字段名。"
    },
    "variant": {
      "type": "\"default\" | \"button\" | \"border\" | undefined",
      "required": false,
      "description": "控制整组可选项的外观。"
    },
    "vertical": {
      "type": "boolean | undefined",
      "required": false,
      "description": "改为纵向排列。"
    },
    "gap": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "相邻内容之间的间距，数字按 px 处理。"
    },
    "defaultValue": {
      "type": "CheckboxValue[] | undefined",
      "required": false,
      "description": "未绑定模型时的初始值，仅初始化时读取。后续变更请使用 v-model。"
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
    "min": {
      "type": "number | undefined",
      "required": false,
      "description": "至少保留的选中数量。"
    },
    "max": {
      "type": "number | undefined",
      "required": false,
      "description": "可同时选中的最大数量。"
    },
    "showSelectAll": {
      "type": "boolean | undefined",
      "required": false,
      "description": "展示批量选择入口，跳过不可选项。"
    },
    "modelValue": {
      "type": "CheckboxValue[] | undefined",
      "required": false,
      "description": "选中值数组，未选择时为空数组。"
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
    "class": "sgo-checkbox-group",
    "role": "group",
    "bindings": {
      "aria-disabled": "control.disabled",
      "aria-labelledby": "field ? field.id+'-label' : undefined",
      "aria-invalid": "!!field?.error.value",
      "aria-describedby": "field?.description.value"
    },
    "children": [
      {
        "tag": "SelectionScope",
        "bindings": {
          "disabled": "control.disabled||!canToggle"
        },
        "condition": "showSelectAll",
        "conditional": true
      },
      {
        "tag": "div",
        "class": "sgo-choice-items",
        "children": [
          {
            "tag": "slot",
            "children": [
              {
                "tag": "SgoCheckbox",
                "bindings": {
                  "disabled": "o.disabled"
                },
                "children": [
                  {
                    "tag": "slot",
                    "name": "option"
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
## checkbox/All
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup } from 'sgo-ui'
const options = [
  {label:'邮件',value:'mail'},
  {label:'短信',value:'sms'},
  {label:'站内信',value:'inbox',disabled:true}
]
const selected=ref(['mail','inbox'])
</script>
<template>
  <SgoCheckboxGroup v-model="selected" show-select-all :options="options" aria-label="通知渠道"/>
</template>
```
## checkbox/Fields
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup } from 'sgo-ui'
const records=[
  {id:0,title:'公开',locked:false},
  {id:1,title:'团队可见',locked:false},
  {id:2,title:'仅管理员',locked:true}
]
const selected=ref([0])
</script>

<template>
  <SgoCheckboxGroup v-model="selected" vertical gap=".75rem" :options="records"
    :field-names="{value:'id',label:'title',disabled:'locked'}" aria-label="显示范围"/>
</template>
```
## checkbox/GroupBasic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup, SgoCheckbox } from 'sgo-ui'
const items=ref(['姓名'])
</script>

<template>
  <SgoCheckboxGroup v-model="items" aria-label="展示字段">
    <SgoCheckbox value="姓名">姓名</SgoCheckbox>
    <SgoCheckbox value="电话">电话</SgoCheckbox>
    <SgoCheckbox value="邮箱">邮箱</SgoCheckbox>
  </SgoCheckboxGroup>
  <output>{{items.join('、')||'未选择'}}</output>
</template>
```
## checkbox/GroupForm
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoCheckboxGroup, SgoButton } from 'sgo-ui'
const options=[
  {label:'邮件',value:0},
  {label:'短信',value:1},
  {label:'站内信',value:2,disabled:true}
]
const model=ref({channels:[] as number[]})
const saved=ref(false)
</script>

<template>
  <SgoForm :model="model" @submit="saved=true" @reset="saved=false">
    <SgoFormItem prop="channels" label="接收渠道" required>
      <SgoCheckboxGroup v-model="model.channels" name="channels" :options="options" @change="saved=false"/>
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">保存</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output v-if="saved">已保存 {{model.channels.length}} 项</output>
    </template>
  </SgoForm>
</template>
```
## checkbox/GroupSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoCheckboxGroup, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref(['邮件'])
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoCheckboxGroup v-model="value" :size="size" :options="['邮件','短信']" aria-label="通知方式"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## checkbox/Limit
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup, SgoCheckbox } from 'sgo-ui'
const values = ref(['姓名'])
</script>

<template>
  <SgoCheckboxGroup v-model="values" :min="1" :max="2" aria-label="展示字段">
    <SgoCheckbox v-for="field in ['姓名','邮箱','电话']" :key="field" :value="field">{{ field }}</SgoCheckbox>
  </SgoCheckboxGroup>
  <output>已选 {{values.length}} / 2</output>
</template>
```
## checkbox/Options
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup } from 'sgo-ui'
const options=[
  {label:'邮件',value:0},
  {label:'短信',value:1},
  {label:'站内信',value:2,disabled:true}
]
const channels=ref([0])
</script>

<template>
  <SgoCheckboxGroup v-model="channels" :options="options" aria-label="通知渠道"/>
  <output>选中值 {{channels}}</output>
</template>
```
## checkbox/Variants
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup } from 'sgo-ui'
const selected = ref(['邮件'])
const options = ['邮件', '短信']
const variants = [
  { value: 'default', label: '默认' },
  { value: 'border', label: '带边框' },
  { value: 'button', label: '按钮式' }
] as const
</script>

<template>
  <div class="variant-comparison">
    <div v-for="item in variants" :key="item.value" class="variant-row">
      <span>{{ item.label }}</span>
      <SgoCheckboxGroup v-model="selected" :options="options" :variant="item.value"
        :aria-label="item.label + '通知渠道'" gap=".625rem" />
    </div>
  </div>
</template>

<style scoped>
.variant-comparison { display:grid; gap:1rem; width:100%; container-type:inline-size }
.variant-row { display:grid; grid-template-columns:4rem minmax(0,1fr); align-items:center; gap:.75rem }
.variant-row > span { color:var(--sgo-color-text-secondary); font-size:.875rem }
@container (max-width:17rem) {
  .variant-row { grid-template-columns:1fr; gap:.25rem }
}
</style>
```
