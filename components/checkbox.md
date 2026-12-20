# SgoCheckbox · 0.1.0-alpha.5
表达独立勾选状态，如同意条款。
## 公开接口
```json
{
  "props": {
    "defaultChecked": {
      "type": "boolean | undefined",
      "required": false,
      "description": "独立使用时初始勾选，组内由组模型控制。"
    },
    "name": {
      "type": "string | undefined",
      "required": false,
      "description": "独立提交时的字段名。"
    },
    "skipGroup": {
      "type": "boolean | undefined",
      "required": false,
      "description": "在组内作为独立复选框，不参与组选择。"
    },
    "required": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标记为必填，表单规则由 FormItem 管理。"
    },
    "variant": {
      "type": "\"default\" | \"button\" | \"border\" | undefined",
      "required": false,
      "description": "独立使用默认普通外观。组内继承分组设置，显式 default 可恢复普通外观。"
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
    "indeterminate": {
      "type": "boolean | undefined",
      "required": false,
      "description": "表示部分选中，仅控制视觉状态。"
    },
    "value": {
      "type": "CheckboxValue | undefined",
      "required": false,
      "description": "当前值，参与模型匹配时保留原始类型。"
    },
    "trueValue": {
      "type": "CheckboxValue | undefined",
      "required": false,
      "description": "勾选时写入的值。"
    },
    "falseValue": {
      "type": "CheckboxValue | undefined",
      "required": false,
      "description": "取消勾选时写入的值。"
    },
    "modelValue": {
      "type": "CheckboxValue | undefined",
      "required": false,
      "description": "独立使用时写入 trueValue 或 falseValue，组内选中项由组模型管理。"
    }
  },
  "events": [
    "change",
    "update:modelValue"
  ],
  "slots": [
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
    "tag": "label",
    "class": "sgo-checkbox",
    "children": [
      {
        "tag": "input",
        "class": "sgo-choice-mark",
        "bindings": {
          "aria-invalid": "field?.error.value ? true : undefined",
          "aria-describedby": "describeField($attrs['aria-describedby'], field?.description.value)",
          "disabled": "disabled"
        }
      },
      {
        "tag": "span",
        "children": [
          {
            "tag": "slot"
          }
        ]
      },
      {
        "tag": "input",
        "condition": "group?.name&&checked&&disabled&&!control.disabled&&!group.disabled",
        "conditional": true
      }
    ]
  }
]
```
## checkbox/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckbox } from 'sgo-ui'
const checked = ref(false)
</script>

<template>
  <SgoCheckbox v-model="checked" name="agreement" required>接受条款</SgoCheckbox>
  <output>{{ checked?'已同意':'未同意' }}</output>
</template>
```
## checkbox/Agreement
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoCheckbox, SgoButton } from 'sgo-ui'
const data=ref({accepted:false})
const saved=ref(false)
</script>

<template>
  <SgoForm :model="data" @submit="saved=true">
    <SgoFormItem label="使用条款" prop="accepted" required>
      <SgoCheckbox v-model="data.accepted" @change="saved=false">我已阅读并同意条款</SgoCheckbox>
    </SgoFormItem>
    <template #actions>
      <SgoButton variant="outlined" html-type="submit" color="primary">确认</SgoButton>
      <output v-if="saved">已确认</output>
    </template>
  </SgoForm>
</template>
```
## checkbox/Border
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckbox } from 'sgo-ui'
const email=ref(true)
const sms=ref(false)
</script>

<template>
  <SgoCheckbox v-model="email" variant="border">邮件</SgoCheckbox>
  <SgoCheckbox v-model="sms" variant="border">短信</SgoCheckbox>
</template>
```
## checkbox/Custom
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckbox } from 'sgo-ui'
const status = ref('off')
</script>

<template>
  <SgoCheckbox v-model="status" true-value="enabled" false-value="off">发送通知</SgoCheckbox>
  <output>{{ status }}</output>
</template>
```
## checkbox/Disabled
```vue
<script setup lang="ts">
import { SgoCheckbox } from 'sgo-ui'

</script>

<template>
  <SgoCheckbox disabled>未开启</SgoCheckbox>
  <SgoCheckbox disabled :model-value="true">已开启</SgoCheckbox>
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
## checkbox/Mixed
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckbox, SgoButton } from 'sgo-ui'
const value=ref(false)
const mixed=ref(true)
</script>

<template>
  <SgoCheckbox v-model="value" :indeterminate="mixed" @change="mixed=false">同步设置</SgoCheckbox>
  <SgoButton @click="mixed=true;value=false">恢复半选</SgoButton>
</template>
```
## checkbox/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoCheckbox, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref(true)
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoCheckbox v-model="value" :size="size">接收通知</SgoCheckbox>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
