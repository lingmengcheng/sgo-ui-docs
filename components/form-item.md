# SgoFormItem · 0.1.0-alpha.5
关联字段标签、校验规则和控件下方的错误信息。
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
    "hidden": {
      "type": "boolean | undefined",
      "required": false,
      "description": "隐藏字段布局，仍保留字段注册和验证。"
    },
    "labelPosition": {
      "type": "\"top\" | \"right\" | \"left\" | undefined",
      "required": false,
      "description": "局部标签位置，覆盖表单设置。"
    },
    "labelWidth": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "局部标签宽度，数字按像素处理。"
    },
    "requiredPosition": {
      "type": "\"right\" | \"left\" | \"hidden\" | undefined",
      "required": false,
      "description": "必填标记位置，仅影响展示。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "局部控件尺寸。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "局部禁用状态，省略时继承表单。"
    },
    "statusIcon": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示校验图标，默认继承表单。"
    },
    "showMessage": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否显示错误文案，默认继承表单。"
    },
    "group": {
      "type": "boolean | undefined",
      "required": false,
      "description": "组合控件自行管理各自的名称与标识。"
    },
    "for": {
      "type": "string | undefined",
      "required": false,
      "description": "指定标签关联的原生控件标识。"
    },
    "prop": {
      "type": "string | undefined",
      "required": false,
      "description": "对应表单模型的字段路径，支持嵌套路径和数组下标。"
    },
    "dependencies": {
      "type": "string[] | undefined",
      "required": false,
      "description": "依赖字段路径，用于关联校验。"
    },
    "help": {
      "type": "string | undefined",
      "required": false,
      "description": "控件下方的补充说明，错误文案优先。"
    },
    "label": {
      "type": "string | undefined",
      "required": false,
      "description": "关联输入控件的字段名称。"
    },
    "rules": {
      "type": "FormRule | FormRule[] | undefined",
      "required": false,
      "description": "局部规则与 Form 中当前路径的规则一起执行。"
    },
    "required": {
      "type": "boolean | undefined",
      "required": false,
      "description": "要求当前字段非空，同时显示必填标识。"
    },
    "error": {
      "type": "string | undefined",
      "required": false,
      "description": "外部错误优先于内置规则产生的错误。"
    }
  },
  "events": [],
  "slots": [
    "default",
    "error",
    "help",
    "label"
  ],
  "members": [
    "clearValidate",
    "focus",
    "resetField",
    "status",
    "validate"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-form-item",
    "bindings": {
      "role": "group ? 'group' : undefined",
      "aria-labelledby": "group && (label || $slots.label) ? id + '-label' : undefined",
      "aria-describedby": "group ? description : undefined"
    },
    "condition": "!hidden",
    "children": [
      {
        "tag": "component",
        "class": "sgo-form-label",
        "condition": "label || $slots.label",
        "is": "group ? 'div' : 'label'",
        "conditional": true,
        "children": [
          {
            "tag": "span",
            "aria-hidden": "true",
            "condition": "required && mark === 'left'",
            "conditional": true
          },
          {
            "tag": "slot",
            "name": "label"
          },
          {
            "tag": "i",
            "aria-hidden": "true",
            "condition": "(colon ?? form?.options.colon) && !/[:：]$/.test(label ?? '')",
            "conditional": true
          },
          {
            "tag": "span",
            "aria-hidden": "true",
            "condition": "required && mark === 'right'",
            "conditional": true
          }
        ]
      },
      {
        "tag": "div",
        "class": "sgo-form-field",
        "children": [
          {
            "tag": "slot"
          },
          {
            "tag": "div",
            "class": "sgo-field-status",
            "aria-hidden": "true",
            "condition": "icon && status !== 'idle'",
            "conditional": true,
            "children": [
              {
                "tag": "Spinner",
                "condition": "status === 'validating'",
                "conditional": true
              },
              {
                "tag": "CircleAlert",
                "condition": "status === 'error'",
                "conditional": true
              },
              {
                "tag": "CircleCheck",
                "conditional": true
              }
            ]
          },
          {
            "tag": "span",
            "role": "alert",
            "condition": "error",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "error"
              }
            ]
          },
          {
            "tag": "small",
            "condition": "help || $slots.help",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "help"
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## form-item/External
```vue
<script setup lang="ts">
import { ref, watch } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const data = ref({ name: 'OLD' })
const error = ref('')
const accepted = ref(false)
watch(
  () => data.value.name,
  () => {
    accepted.value = false
    error.value = ''
  },
)
function verify() {
  accepted.value = data.value.name === 'TEAM'
  error.value = accepted.value ? '' : '邀请码无效，请使用 TEAM'
}
</script>
<template>
  <SgoForm style="max-width: 22rem" :model="data" @submit="verify">
    <SgoFormItem prop="name" label="邀请代码" :error="error">
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">核验邀请码</SgoButton>
      <output role="status">{{ accepted ? '核验通过' : '' }}</output>
    </template>
  </SgoForm>
</template>
```
## form-item/Feedback
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '' })
async function check(value: unknown) {
  await new Promise((resolve) => setTimeout(resolve, 850))
  return value !== 'admin' || '该账号已被使用'
}
</script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem
      prop="name"
      label="账号"
      status-icon
      required
      :rules="{ validator: check }"
      v-slot="{ status }"
    >
      <SgoInput width="100%" v-model="data.name" clearable placeholder="输入账号" />
      <small v-if="status !== 'error'" role="status">
        {{
          status === 'validating'
            ? '正在检查账号…'
            : status === 'success'
              ? '账号可用'
              : '输入 admin 查看占用提示'
        }}
      </small>
    </SgoFormItem>
  </SgoForm>
</template>
```
## form-item/Field
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '' })
</script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem prop="name" label="显示名称" help="用于团队成员列表">
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
  </SgoForm>
</template>
```
## form-item/Group
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '', first: '' })
</script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem group label="联系人">
      <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; width: 100%">
        <SgoInput v-model="data.name" aria-label="姓" placeholder="姓" width="100%" />
        <SgoInput v-model="data.first" aria-label="名" placeholder="名" width="100%" />
      </div>
    </SgoFormItem>
  </SgoForm>
</template>
```
## form-item/Help
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '' })
</script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem prop="name" label="项目名" :rules="{ min: 3, message: '至少输入三个字符' }">
      <SgoInput width="100%" v-model="data.name" clearable />
      <template #help>已输入 {{ data.name.length }} 个字符</template>
    </SgoFormItem>
  </SgoForm>
</template>
```
## form-item/Label
```vue
<script setup lang="ts">
import { CircleQuestionMark } from '@lucide/vue'
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoTooltip } from 'sgo-ui'
const data = ref({ name: '' })
</script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem prop="name">
      <template #label>
        <span class="label-row">
          <span>别名</span>
          <SgoTooltip content="仅对团队成员可见">
            <span class="hint" role="img" tabindex="0" aria-label="别名可见范围" @click.stop.prevent>
              <CircleQuestionMark size="1em" aria-hidden="true" />
            </span>
          </SgoTooltip>
        </span>
      </template>
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
  </SgoForm>
</template>

<style scoped>
.label-row {
  display: inline-flex;
  align-items: center;
  gap: 0.2em;
}
.label-row .sgo-tooltip {
  display: flex;
}
.hint {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.35em;
  height: 1.35em;
  color: var(--sgo-color-text-secondary);
  cursor: default;
}
.hint:is(:hover, :focus-visible) {
  color: var(--sgo-color-primary);
}
</style>
```
## form-item/Mark
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoButton, SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '' })
const options = { left: '左侧', right: '右侧', hidden: '隐藏' }
const mode = ref<keyof typeof options>('left')
const valid = ref(false)
</script>
<template>
  <div style="width: 100%">
    <SgoRadioGroup v-model="mode" variant="button" button-style="solid" size="medium" aria-label="必填标记位置">
      <SgoRadio v-for="(text, key) in options" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  </div>
  <SgoForm style="max-width: 22rem" :model="data" @input="valid = false" @submit="valid = true">
    <SgoFormItem prop="name" label="显示名称" :required-position="mode" required>
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">验证</SgoButton>
      <output role="status">{{ valid ? '校验通过' : '' }}</output>
    </template>
  </SgoForm>
</template>
```
## form-item/Message
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const data = ref({ name: '' })
const valid = ref(false)
</script>
<template>
  <SgoForm style="max-width: 22rem" :model="data" @input="valid = false" @submit="valid = true">
    <SgoFormItem prop="name" label="负责人" required>
      <SgoInput width="100%" v-model="data.name" clearable />
      <template #error="{ message }">{{ message }}，请填写负责人姓名</template>
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">验证</SgoButton>
      <output role="status">{{ valid ? '校验通过' : '' }}</output>
    </template>
  </SgoForm>
</template>
```
## form-item/Methods
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui'
const data = ref({ name: '林溪' })
const field = ref<InstanceType<typeof SgoFormItem>>()
</script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem prop="name" label="显示名称" ref="field" required status-icon help="初始值为林溪">
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
    <template #actions>
      <SgoButton @click="field?.validate()">校验</SgoButton>
      <SgoButton @click="field?.focus()">聚焦</SgoButton>
      <SgoButton @click="field?.resetField()">恢复初值</SgoButton>
    </template>
  </SgoForm>
</template>
```
## form-item/Override
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '林溪', note: '可编辑' })
const sizes = { small: '小号', medium: '中号', large: '大号' }
const size = ref<keyof typeof sizes>('medium')
</script>
<template>
  <div style="width: 100%">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="备注尺寸">
      <SgoRadio v-for="(text, key) in sizes" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  </div>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem prop="name" label="显示名称" disabled>
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
    <SgoFormItem prop="note" label="备注" :size="size">
      <SgoInput width="100%" v-model="data.note" />
    </SgoFormItem>
  </SgoForm>
</template>
```
## form-item/Position
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput } from 'sgo-ui'
const data = ref({ name: '林溪', bio: '', team: '设计组' })
</script>
<template>
  <SgoForm style="max-width: 32rem" :model="data" label-position="right">
    <SgoFormItem prop="team" label="所属团队"><SgoInput width="100%" v-model="data.team" /></SgoFormItem>
    <SgoFormItem prop="name" label="显示名称" label-position="left" label-width="7rem">
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
    <SgoFormItem prop="bio" label="个人简介" label-position="top">
      <SgoInput width="100%" v-model="data.bio" type="textarea" />
    </SgoFormItem>
  </SgoForm>
</template>
```
## form-item/Unlabelled
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoSwitch, SgoInput } from 'sgo-ui'
const data = ref({ notify: true, email: 'lin@example.com' })
</script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem><SgoSwitch v-model="data.notify">接收项目更新</SgoSwitch></SgoFormItem>
    <SgoFormItem v-if="data.notify" prop="email" label="接收邮箱">
      <SgoInput width="100%" type="email" v-model="data.email" />
    </SgoFormItem>
  </SgoForm>
</template>
```
