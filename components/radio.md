# SgoRadio · 0.1.0-alpha.5
表示单个互斥选项，多项共享值时配合 SgoRadioGroup。
## 公开接口
```json
{
  "props": {
    "defaultChecked": {
      "type": "boolean | undefined",
      "required": false,
      "description": "独立使用时初始勾选，组内由组模型控制。"
    },
    "value": {
      "type": "RadioValue",
      "required": true,
      "description": "当前值，参与模型匹配时保留原始类型。"
    },
    "name": {
      "type": "string | undefined",
      "required": false,
      "description": "提交表单时使用的字段名。"
    },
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
    "modelValue": {
      "type": "RadioValue | null | undefined",
      "required": false,
      "description": "选中项的值，比较时保留值类型。"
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
    "class": "sgo-radio",
    "children": [
      {
        "tag": "input",
        "class": "sgo-choice-mark",
        "bindings": {
          "disabled": "group?.disabled || control.disabled"
        }
      },
      {
        "tag": "span",
        "children": [
          {
            "tag": "slot"
          }
        ]
      }
    ]
  }
]
```
## radio/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadio } from 'sgo-ui'
const method = ref('email')
</script>

<template>
  <SgoRadio v-model="method" name="channel" value="email">邮件</SgoRadio>
  <SgoRadio v-model="method" name="channel" value="sms">短信</SgoRadio>
</template>
```
## radio/Boolean
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadio } from 'sgo-ui'
const answer=ref(false)
const changes=ref(0)
</script>

<template>
  <SgoRadio v-model="answer" name="publish" :value="true" @change="changes++">立即发布</SgoRadio>
  <SgoRadio v-model="answer" name="publish" :value="false" @change="changes++">保存草稿</SgoRadio>
  <output>{{answer}} · 已切换 {{changes}} 次</output>
</template>
```
## radio/BorderRadio
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadio } from 'sgo-ui'
const mode=ref('标准')
</script>

<template>
  <SgoRadio v-for="v in ['标准','加急']" :key="v" v-model="mode" name="delivery" :value="v" variant="border"/>
</template>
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
## radio/Disabled
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadio, SgoCheckbox } from 'sgo-ui'
const value=ref('team')
const locked=ref(true)
</script>

<template>
  <SgoRadio v-model="value" name="access" value="team" :disabled="locked">团队</SgoRadio>
  <SgoRadio v-model="value" name="access" value="public">公开</SgoRadio>
  <SgoCheckbox v-model="locked">禁用团队选项</SgoCheckbox>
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
## radio/Native
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadio, SgoButton } from 'sgo-ui'
const delivery=ref('standard')
const result=ref('')
function submit(event:Event){
  result.value=String(new FormData(event.target as HTMLFormElement).get('delivery'))
}
</script>

<template>
  <form style="display:flex;align-items:center;flex-wrap:wrap;gap:1rem" @submit.prevent="submit">
    <SgoRadio v-model="delivery" name="delivery" value="standard" required>标准</SgoRadio>
    <SgoRadio v-model="delivery" name="delivery" value="express" required>加急</SgoRadio>
    <SgoButton html-type="submit">提交</SgoButton>
    <output v-if="result">delivery = {{result}}</output>
  </form>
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
