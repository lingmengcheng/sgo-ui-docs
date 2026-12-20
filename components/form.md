# SgoForm · 0.1.0-alpha.5
管理字段模型、校验和重置，与 SgoFormItem 配套。
## 公开接口
```json
{
  "props": {
    "validateTrigger": {
      "type": "\"blur\" | \"change\" | readonly (\"blur\" | \"change\")[] | undefined",
      "required": false,
      "description": "自动校验时机，空数组表示仅手动或提交时验证。"
    },
    "colon": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标签末尾显示冒号。"
    },
    "inline": {
      "type": "boolean | undefined",
      "required": false,
      "description": "行内排列筛选项，空间不足时换行。"
    },
    "layout": {
      "type": "\"horizontal\" | \"vertical\" | \"inline\" | undefined",
      "required": false,
      "description": "表单布局，显式设置时优先于 inline。"
    },
    "labelAlign": {
      "type": "\"right\" | \"left\" | undefined",
      "required": false,
      "description": "水平布局的标签对齐方式。"
    },
    "variant": {
      "type": "SgoFieldVariant | undefined",
      "required": false,
      "description": "整组输入控件外观，字段自身设置优先。"
    },
    "requiredMark": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否显示必填标记，不改变验证规则。"
    },
    "scrollToFirstError": {
      "type": "boolean | undefined",
      "required": false,
      "description": "校验失败后滚动到首个错误字段。"
    },
    "requiredPosition": {
      "type": "\"right\" | \"left\" | \"hidden\" | undefined",
      "required": false,
      "description": "必填标记的位置，隐藏标记不影响校验。"
    },
    "showMessage": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否显示控件下方的错误，关闭后仍向辅助技术提供错误内容。"
    },
    "statusIcon": {
      "type": "boolean | undefined",
      "required": false,
      "description": "在反馈区显示校验状态图标。"
    },
    "validateOnRuleChange": {
      "type": "boolean | undefined",
      "required": false,
      "description": "规则调整时重新检查字段。"
    },
    "scrollToError": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提交失败时将首个错误字段滚动到可见区域。"
    },
    "focusOnError": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提交失败后聚焦首个错误控件。"
    },
    "labelPosition": {
      "type": "\"top\" | \"right\" | \"left\" | undefined",
      "required": false,
      "description": "表单标签相对于控件的位置。"
    },
    "labelWidth": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "统一标签列宽，数字按 px 处理。"
    },
    "model": {
      "type": "FormModel",
      "required": true,
      "description": "表单字段的响应式数据对象。"
    },
    "initialValues": {
      "type": "FormModel | undefined",
      "required": false,
      "description": "挂载时复制到模型的初始值，按顶层字段覆盖，后续更新不覆盖用户输入。"
    },
    "rules": {
      "type": "FormRules | undefined",
      "required": false,
      "description": "校验规则，按字段路径匹配。"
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
    }
  },
  "events": [
    "invalid",
    "reset",
    "submit"
  ],
  "slots": [
    "default",
    "actions"
  ],
  "members": [
    "clearValidate",
    "focusField",
    "getFieldState",
    "resetFields",
    "scrollToField",
    "submit",
    "validate",
    "validating"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "form",
    "class": "sgo-form",
    "bindings": {
      "aria-busy": "validating"
    },
    "children": [
      {
        "tag": "slot"
      },
      {
        "tag": "div",
        "class": "sgo-form-actions",
        "condition": "$slots.actions",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "actions"
          }
        ]
      }
    ]
  }
]
```
## form/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const data = ref({email:'',code:''})
const saved = ref(false)
</script>

<template>
  <SgoForm :model="data" @submit="saved = true" @reset="saved = false" @input="saved = false">
    <SgoFormItem label="邮箱" prop="email" required>
      <SgoInput v-model="data.email" type="email" placeholder="name@example.com" />
    </SgoFormItem>
    <SgoFormItem label="编号" prop="code" help="输入 4 位数字，可保留开头的 0" :rules="{pattern:/^[0-9]{4}$/, message:'请输入四位数字'}" required>
      <SgoInput v-model="data.code" type="number" :maxlength="4" />
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">保存</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output aria-live="polite">{{ saved ? '校验通过' : '' }}</output>
    </template>
  </SgoForm>
</template>
```
## form/Async
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoLoading } from 'sgo-ui'
const data = ref({name:''})
async function check(value: unknown) {
  await new Promise(resolve => setTimeout(resolve, 600))
  return value === 'admin' ? '用户名已存在' : true
}
</script>

<template>
  <SgoForm :model="data">
    <SgoFormItem label="用户名" prop="name" v-slot="{ validating }" required :rules="{validator: check}"
      :error="data.name === 'root' ? '系统保留名称' : ''">
      <SgoInput v-model="data.name" clearable :aria-busy="validating" />
      <SgoLoading :loading="validating" :delay="200" text="正在检查用户名" />
    </SgoFormItem>
  </SgoForm>
</template>
```
## form/Batch
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const data = ref({ name: '', email: '' })
const form = ref<InstanceType<typeof SgoForm>>()
const keys = ['name', 'email']
</script>
<template>
  <SgoForm
    :model="data"
    ref="form"
    :rules="{ name: { required: true }, email: { required: true } }"
    status-icon
    ><SgoFormItem prop="name" label="姓名"><SgoInput v-model="data.name" /></SgoFormItem
    ><SgoFormItem prop="email" label="联系邮箱"><SgoInput v-model="data.email" type="email" /></SgoFormItem
    ><template #actions
      ><SgoButton @click="form?.validate(keys)">检查联系方式</SgoButton
      ><SgoButton @click="form?.clearValidate(keys)">清除提示</SgoButton
      ><SgoButton @click="form?.resetFields(keys)">恢复初值</SgoButton></template
    ></SgoForm
  >
</template>
```
## form/Confirm
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const data=ref({email:'',confirm:''})
const form=ref<InstanceType<typeof SgoForm>>()
const match=(value:unknown)=>value===data.value.email || '两次输入不一致'
</script>

<template>
  <SgoForm ref="form" :model="data">
    <SgoFormItem prop="email" label="邮箱" required>
      <SgoInput v-model="data.email" type="email"/>
    </SgoFormItem>
    <SgoFormItem prop="confirm" label="确认邮箱" required :dependencies="['email']" :rules="{validator:match}">
      <SgoInput v-model="data.confirm" />
    </SgoFormItem>
    <template #actions>
      <SgoButton @click="form?.validate('confirm')">检查确认项</SgoButton>
      <SgoButton @click="form?.resetFields('confirm')">重置确认项</SgoButton>
    </template>
  </SgoForm>
</template>
```
## form/Contacts
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
let next=1
const message=ref('')
const data=ref({people:[{id:0,email:''}]})
</script>

<template>
  <SgoForm :model="data" @submit="message='校验通过'" @input="message=''">
    <SgoFormItem v-for="(person,i) in data.people" :key="person.id" :prop="'people.'+i+'.email'" :label="'联系人 '+(i+1)" required>
      <SgoInput v-model="person.email" type="email" placeholder="联系邮箱" />
      <SgoButton variant="text" v-if="data.people.length>1" @click="data.people.splice(i,1);message=''">移除</SgoButton>
    </SgoFormItem>
    <template #actions>
      <SgoButton @click="data.people.push({id:next++,email:''});message=''">添加联系人</SgoButton>
      <SgoButton html-type="submit">验证</SgoButton>
      <output>{{message}}</output>
    </template>
  </SgoForm>
</template>
```
## form/Defaults
```vue
<script setup lang="ts">
import { reactive } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const model = reactive({ contact:{name:''} })
const initial = { contact:{name:'林溪'} }
</script>
<template>
  <SgoForm :model="model" :initial-values="initial">
    <SgoFormItem label="联系人" prop="contact.name">
      <SgoInput v-model="model.contact.name" />
    </SgoFormItem>
    <template #actions><SgoButton html-type="reset">恢复初始值</SgoButton></template>
  </SgoForm>
</template>
```
## form/Disabled
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '林溪', email: 'lin@example.com' })
const locked = ref(true)
</script>
<template>
  <SgoSwitch v-model="locked">禁用表单</SgoSwitch
  ><SgoForm :model="data" :disabled="locked"
    ><SgoFormItem prop="name" label="姓名"><SgoInput v-model="data.name" /></SgoFormItem
    ><SgoFormItem :disabled="false" prop="email" label="联系邮箱"
      ><SgoInput v-model="data.email" type="email" /></SgoFormItem
  ></SgoForm>
</template>
```
## form/FieldAppearance
```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoSwitch } from 'sgo-ui'
const model = reactive({ name:'设计组', code:'D01', note:'' })
const show = ref(true)
</script>
<template>
  <SgoForm :model="model" layout="horizontal" colon validate-trigger="blur" label-align="right" variant="filled" :required-mark="false" scroll-to-first-error>
    <SgoFormItem label="名称" prop="name" required><SgoInput v-model="model.name" /></SgoFormItem>
    <SgoFormItem label="编号" prop="code" :colon="false" validate-trigger="change" :rules="{min:3,message:'编号至少三位'}"><SgoInput v-model="model.code" variant="outlined" /></SgoFormItem>
    <SgoFormItem label="添加备注"><SgoSwitch v-model="show" aria-label="添加备注" /></SgoFormItem>
    <SgoFormItem label="备注" prop="note" :hidden="!show"><SgoInput v-model="model.note" /></SgoFormItem>
  </SgoForm>
</template>
```
## form/Grid
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoRow, SgoCol, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '林溪', email: 'lin@example.com' })
</script>
<template>
  <SgoForm :model="data"
    ><SgoRow :gutter="16"
      ><SgoCol :span="24" :md="12"
        ><SgoFormItem prop="name" label="姓名"
          ><SgoInput width="100%" v-model="data.name" /></SgoFormItem></SgoCol
      ><SgoCol :span="24" :md="12"
        ><SgoFormItem prop="email" label="联系邮箱"
          ><SgoInput width="100%" v-model="data.email" type="email" /></SgoFormItem></SgoCol></SgoRow
  ></SgoForm>
</template>
```
## form/Inline
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const data = ref({ name: '' })
const keyword = ref('')
const projects = ['设计规范', '设计评审', '产品路线图']
</script>
<template>
  <SgoForm :model="data" inline @submit="keyword = data.name.trim()" @reset="keyword = ''"
    ><SgoFormItem prop="name"
      ><SgoInput v-model="data.name" aria-label="项目名称" placeholder="项目名称" clearable /></SgoFormItem
    ><template #actions
      ><SgoButton html-type="submit" color="primary" variant="solid">查询</SgoButton
      ><SgoButton html-type="reset">重置</SgoButton></template
    ></SgoForm
  ><output aria-live="polite">{{
    projects.filter((item) => item.includes(keyword)).join('、') || '暂无匹配项目'
  }}</output>
</template>
```
## form/Layout
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSpaceCompact, SgoButton, SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '林溪', email: 'lin@example.com' })
const options = { top: '顶部', left: '左对齐', right: '右对齐' }
const mode = ref<keyof typeof options>('top')
</script>
<template>
  <SgoSpaceCompact aria-label="标签位置"
    ><SgoButton
      v-for="(text, key) in options"
      :key="key"
      :color="key === mode ? 'primary' : 'default'" :variant="key === mode ? 'solid' : 'outlined'"
      :aria-pressed="mode === key"
      @click="mode = key"
      >{{ text }}</SgoButton
    ></SgoSpaceCompact
  ><SgoForm :model="data" :label-position="mode" label-width="auto"
    ><SgoFormItem prop="name" label="姓名"><SgoInput v-model="data.name" /></SgoFormItem
    ><SgoFormItem prop="email" label="联系邮箱"><SgoInput v-model="data.email" type="email" /></SgoFormItem
  ></SgoForm>
</template>
```
## form/Locate
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const data = ref({ names: ['林溪', '陈晨', '陆远', ''] })
const form = ref<InstanceType<typeof SgoForm>>()
const message = ref('')
</script>
<template>
  <SgoForm :model="data" ref="form" scroll-to-error @submit="message = '全部通过'" @input="message = ''"
    ><div style="max-height: 10rem; overflow: auto; display: grid; gap: 1rem">
      <SgoFormItem
        v-for="(_, i) in data.names"
        :key="i"
        :prop="'names.' + i"
        :label="'成员 ' + (i + 1)"
        required
        ><SgoInput v-model="data.names[i]"
      /></SgoFormItem>
    </div>
    <template #actions
      ><SgoButton html-type="submit" color="primary" variant="solid">检查成员</SgoButton
      ><SgoButton @click="form?.scrollToField('names.0')">回到首项</SgoButton
      ><output role="status">{{ message }}</output></template
    ></SgoForm
  >
</template>
```
## form/Manual
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const data = ref({ name: '' })
const check = (value: unknown) => /^SG-\d{4}$/.test(String(value)) || '请输入有效代号，例如 SG-2026'
</script>
<template>
  <SgoForm :model="data" status-icon
    ><SgoFormItem
      label="项目代号"
      prop="name"
      :rules="{ trigger: 'submit', validator: check }"
      help="以 SG- 开头，后接四位数字"
      ><SgoInput v-model="data.name" placeholder="SG-2026" /></SgoFormItem
    ><template #actions><SgoButton html-type="submit">检查格式</SgoButton></template></SgoForm
  >
</template>
```
## form/Project
```vue
<script setup lang="ts">
import { ref, watch } from 'vue'
import { SgoButton, SgoForm, SgoFormItem, SgoInput, SgoInputNumber, SgoRadioGroup, SgoSelect, SgoSwitch } from 'sgo-ui'

const data = ref({name:'', city:null as number | null, access:'team', days:7, notify:true})
const saved = ref('')
watch(data, () => { saved.value = '' }, { deep: true })
const locations = [{label:'上海',value:0},{label:'杭州',value:1},{label:'深圳',value:2}]
const access = [{label:'仅自己',value:'private'},{label:'团队',value:'team'}]
</script>
<template>
  <SgoForm :model="data" label-position="right" :label-width="96"
    @submit="saved = data.name" @reset="saved = ''">
    <SgoFormItem label="项目名称" prop="name" required help="最多 24 个字符">
      <SgoInput v-model.trim="data.name" :maxlength="24" placeholder="输入项目名称" />
    </SgoFormItem>
    <SgoFormItem label="所在城市" prop="city" required>
      <SgoSelect v-model="data.city" :options="locations" clearable searchable />
    </SgoFormItem>
    <SgoFormItem label="可见范围" prop="access">
      <SgoRadioGroup v-model="data.access" :options="access" />
    </SgoFormItem>
    <SgoFormItem label="保留天数" prop="days" required help="允许 1 到 30 天">
      <SgoInputNumber v-model="data.days" :min="1" :max="30" />
    </SgoFormItem>
    <SgoFormItem label="项目通知" prop="notify">
      <SgoSwitch v-model="data.notify">接收变更提醒</SgoSwitch>
    </SgoFormItem>
    <template #actions>
      <SgoButton color="primary" variant="solid" html-type="submit">保存设置</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output aria-live="polite">{{saved ? '已保存「'+saved+'」' : ''}}</output>
    </template>
  </SgoForm>
</template>
```
## form/Rules
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ email: '' })
const notify = ref(false)
</script>
<template>
  <SgoSwitch v-model="notify">接收邮件通知</SgoSwitch
  ><SgoForm :model="data" validate-on-rule-change
    ><SgoFormItem :required="notify" prop="email" label="联系邮箱"
      ><SgoInput v-model="data.email" type="email" /></SgoFormItem
  ></SgoForm>
</template>
```
## form/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSpaceCompact, SgoButton, SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '林溪', email: 'lin@example.com' })
const options = { small: '小号', medium: '中号', large: '大号' }
const mode = ref<keyof typeof options>('medium')
</script>
<template>
  <SgoSpaceCompact aria-label="尺寸"
    ><SgoButton
      v-for="(text, key) in options"
      :key="key"
      :color="key === mode ? 'primary' : 'default'" :variant="key === mode ? 'solid' : 'outlined'"
      :aria-pressed="mode === key"
      @click="mode = key"
      >{{ text }}</SgoButton
    ></SgoSpaceCompact
  ><SgoForm :model="data" :size="mode"
    ><SgoFormItem prop="name" label="姓名"><SgoInput v-model="data.name" /></SgoFormItem
    ><SgoFormItem prop="email" label="联系邮箱"><SgoInput v-model="data.email" type="email" /></SgoFormItem
  ></SgoForm>
</template>
```
## form/Triggers
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const data = ref({ name: '' })
</script>
<template>
  <SgoForm :model="data" status-icon
    ><SgoFormItem
      prop="name"
      label="简称"
      :rules="[
        { required: true, trigger: 'blur', message: '请填写简称' },
        { min: 2, max: 6, trigger: ['change', 'blur'], message: '请输入 2 至 6 个字符' },
      ]"
      ><SgoInput v-model="data.name" /></SgoFormItem
    ><template #actions><SgoButton html-type="submit">校验全部规则</SgoButton></template></SgoForm
  >
</template>
```
