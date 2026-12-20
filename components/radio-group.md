# SgoRadioGroup · 0.1.0-alpha.5
在少量可见选项中选择一个值。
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
      "type": "RadioValue | undefined",
      "required": false,
      "description": "未绑定模型时的初始值，仅初始化时读取。后续变更请使用 v-model。"
    },
    "block": {
      "type": "boolean | undefined",
      "required": false,
      "description": "横排选项等分父级宽度，适合筛选栏。"
    },
    "orientation": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "排列方向，指定后优先于 vertical。"
    },
    "optionType": {
      "type": "\"default\" | \"button\" | undefined",
      "required": false,
      "description": "普通单选或按钮式单选，优先于 variant。"
    },
    "buttonStyle": {
      "type": "\"solid\" | \"outline\" | undefined",
      "required": false,
      "description": "按钮式单选的选中外观，默认描边。"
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
    "required": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标记为必填，表单规则由 FormItem 管理。"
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
    "class": "sgo-radio-group sgo-choice-items",
    "role": "radiogroup",
    "bindings": {
      "aria-required": "required||field?.required.value",
      "aria-disabled": "control.disabled",
      "aria-labelledby": "field ? field.id+'-label' : undefined",
      "aria-invalid": "!!field?.error.value",
      "aria-describedby": "field?.description.value"
    },
    "children": [
      {
        "tag": "slot",
        "children": [
          {
            "tag": "SgoRadio",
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
```
## radio/Buttons
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio } from 'sgo-ui'
const range=ref('周')
</script>

<template>
  <SgoRadioGroup v-model="range" option-type="button" button-style="solid" block aria-label="统计周期">
    <SgoRadio v-for="item in ['日','周','月']" :key="item" :value="item">{{item}}</SgoRadio>
  </SgoRadioGroup>
</template>
```
## radio/Fields
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup } from 'sgo-ui'
const records=[
  {id:0,title:'公开',locked:false},
  {id:1,title:'团队可见',locked:false},
  {id:2,title:'仅管理员',locked:true}
]
const scope=ref(0)
</script>

<template>
  <SgoRadioGroup v-model="scope" :options="records" :field-names="{value:'id',label:'title',disabled:'locked'}" aria-label="可见范围"/>
</template>
```
## radio/GroupBasic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio } from 'sgo-ui'
const view=ref('all')
</script>

<template>
  <SgoRadioGroup v-model="view" aria-label="查看范围">
    <SgoRadio value="all">全部</SgoRadio>
    <SgoRadio value="mine">我的</SgoRadio>
  </SgoRadioGroup>
</template>
```
## radio/GroupForm
```vue
<script setup lang="ts">
import {ref} from 'vue'
import {SgoForm,SgoFormItem,SgoRadioGroup,SgoRadio,SgoCheckbox,SgoButton} from 'sgo-ui'
const data=ref({channel:null as string|null})
const locked=ref(false)
const saved=ref('')
</script>
<template>
  <SgoCheckbox v-model="locked">禁用整组</SgoCheckbox>
  <SgoForm :model="data" @submit="saved=data.channel ?? ''">
    <SgoFormItem label="通知渠道" prop="channel" required>
      <SgoRadioGroup name="channel" v-model="data.channel" :disabled="locked" @change="saved=''">
        <SgoRadio value="邮件">邮件</SgoRadio>
        <SgoRadio value="短信">短信</SgoRadio>
      </SgoRadioGroup>
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" :disabled="locked">保存</SgoButton>
      <output v-if="saved">已保存 {{ saved }}</output>
    </template>
  </SgoForm>
</template>
```
## radio/GroupSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, type SgoSize } from 'sgo-ui'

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
      <SgoRadioGroup :size="size" :options="['周','月','年']" aria-label="统计周期" variant="button" v-model="value"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## radio/Options
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup } from 'sgo-ui'
const plan = ref(0)
const options = [{value:0,label:'基础版'},{value:1,label:'专业版'},{value:2,label:'企业版',disabled:true}]
</script>

<template>
  <SgoRadioGroup v-model="plan" aria-label="方案" :options="options" />
  <output>方案 {{plan}}</output>
</template>
```
## radio/Plans
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup } from 'sgo-ui'
const plan=ref(10)
const plans=[{label:'基础版',value:10},{label:'专业版',value:100}]
</script>

<template>
  <SgoRadioGroup v-model="plan" variant="border" :options="plans" aria-label="存储套餐">
    <template #option="{option}">
      {{option.label}} <small>{{option.value}} GB</small>
    </template>
  </SgoRadioGroup>
</template>
```
## radio/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref('个人')
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoRadio v-for="item in ['个人','团队']" :key="item" v-model="value" :size="size" :value="item">{{item}}</SgoRadio>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## radio/Vertical
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio } from 'sgo-ui'
const mode=ref(false)
</script>

<template>
  <SgoRadioGroup v-model="mode" orientation="vertical" aria-label="发布方式">
    <SgoRadio :value="true">立即发布</SgoRadio>
    <SgoRadio :value="false">保存草稿</SgoRadio>
  </SgoRadioGroup>
</template>
```
