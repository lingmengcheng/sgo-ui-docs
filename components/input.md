# SgoInput · 0.1.0-alpha.5
输入文本、手机号和保留前导零的编号。数值步进用 SgoInputNumber。
## 公开接口
```json
{
  "props": {
    "htmlSize": {
      "type": "number | undefined",
      "required": false,
      "description": "原生输入框的可见字符宽度，与控件尺寸分开设置。"
    },
    "autoComplete": {
      "type": "string | undefined",
      "required": false,
      "description": "浏览器自动填充提示，如 email。"
    },
    "modelValue": {
      "type": "string | number | null | undefined",
      "required": false,
      "description": "接受字符串、数字或空值，展示格式可由 formatter 定制。"
    },
    "modelModifiers": {
      "type": "{ trim?: boolean | undefined; } | undefined",
      "required": false,
      "description": "由 Vue 传入的 v-model 修饰符。"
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
    "readonly": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许查看当前内容，禁止编辑。"
    },
    "required": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标记为必填，表单规则由 FormItem 管理。"
    },
    "error": {
      "type": "string | undefined",
      "required": false,
      "description": "外部错误文案，传空字符串解除外部错误。"
    },
    "clearable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提供清空当前值的入口。"
    },
    "allowClear": {
      "type": "boolean | undefined",
      "required": false,
      "description": "有值且可编辑时允许清空，优先于 clearable。"
    },
    "showPassword": {
      "type": "boolean | undefined",
      "required": false,
      "description": "为密码输入提供显示和隐藏切换入口。"
    },
    "showWordLimit": {
      "type": "boolean | undefined",
      "required": false,
      "description": "展示当前计数和长度上限。"
    },
    "showCount": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示字数统计，显式指定时优先于 showWordLimit。"
    },
    "prefix": {
      "type": "string | undefined",
      "required": false,
      "description": "输入内容前的文字，复杂内容使用同名插槽。"
    },
    "suffix": {
      "type": "string | undefined",
      "required": false,
      "description": "输入内容后的文字，复杂内容使用同名插槽。"
    },
    "wordLimitPosition": {
      "type": "\"inside\" | \"outside\" | undefined",
      "required": false,
      "description": "inside 为框内右侧，outside 为框外下方右侧。"
    },
    "rows": {
      "type": "number | undefined",
      "required": false,
      "description": "textarea 初始行数；至少 1，默认 3。"
    },
    "autosize": {
      "type": "boolean | { minRows?: number | undefined; maxRows?: number | undefined; } | undefined",
      "required": false,
      "description": "自动高度；对象限定最少/最多行数，启用后关闭手动拖拽。"
    },
    "resize": {
      "type": "\"horizontal\" | \"vertical\" | \"both\" | \"none\" | undefined",
      "required": false,
      "description": "textarea 手动缩放方向，默认 vertical。"
    },
    "type": {
      "type": "\"number\" | \"text\" | \"textarea\" | \"password\" | \"search\" | \"email\" | \"url\" | \"tel\" | undefined",
      "required": false,
      "description": "原生输入类型或 textarea。数字输入仍以文本为主，需要数值模型时用 InputNumber。"
    },
    "variant": {
      "type": "SgoFieldVariant | undefined",
      "required": false,
      "description": "指定输入框边框和底色表现。"
    },
    "allowExceed": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许超过长度限制并显示超限状态。"
    },
    "countCharacters": {
      "type": "((value: string) => number) | undefined",
      "required": false,
      "description": "自定义长度计算方式，例如按用户可见字符计数。"
    },
    "maxlength": {
      "type": "number | undefined",
      "required": false,
      "description": "输入长度上限，配合 allowExceed 控制超限处理。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "status": {
      "type": "SgoValidationStatus | undefined",
      "required": false,
      "description": "控制边框语义，错误详情由 error 提供。"
    },
    "clearTrigger": {
      "type": "\"focus\" | \"hover\" | \"always\" | undefined",
      "required": false,
      "description": "控制清除按钮在悬浮、聚焦或常驻时显示。"
    },
    "radius": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "自定义圆角，省略时沿用主题设置。"
    },
    "clearLabel": {
      "type": "string | undefined",
      "required": false,
      "description": "清除按钮的无障碍名称。"
    },
    "formatter": {
      "type": "((value: string) => string) | undefined",
      "required": false,
      "description": "模型字符串转展示字符串；不改写模型。"
    },
    "parser": {
      "type": "((value: string) => string) | undefined",
      "required": false,
      "description": "展示输入转模型字符串；可独立于 formatter 使用。"
    }
  },
  "events": [
    "blur",
    "change",
    "clear",
    "focus",
    "input",
    "password-visible-change",
    "update:modelValue"
  ],
  "slots": [
    "append",
    "clear-icon",
    "count",
    "password-icon",
    "prefix",
    "prepend",
    "suffix"
  ],
  "members": [
    "blur",
    "clear",
    "focus",
    "input",
    "isComposing",
    "isFocused",
    "resizeTextarea",
    "select",
    "setSelectionRange"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "span",
    "class": "sgo-input-layout",
    "children": [
      {
        "tag": "span",
        "class": "sgo-input-group",
        "children": [
          {
            "tag": "span",
            "class": "sgo-input-group__addon",
            "condition": "$slots.prepend",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "prepend"
              }
            ]
          },
          {
            "tag": "span",
            "class": "sgo-input",
            "children": [
              {
                "tag": "span",
                "class": "sgo-input__decoration",
                "condition": "prefix || $slots.prefix",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "prefix"
                  }
                ]
              },
              {
                "tag": "component",
                "bindings": {
                  "aria-invalid": "fieldError || error || exceeded || status === 'error' ? 'true' : $attrs['aria-invalid'] as 'true' | 'false' | 'grammar' | 'spelling' | undefined",
                  "aria-describedby": "describeField($attrs['aria-describedby'], !fieldError && error ? generatedId + '-error' : field?.description.value)",
                  "disabled": "control.disabled"
                },
                "is": "isTextarea ? 'textarea' : 'input'"
              },
              {
                "tag": "SgoTooltip",
                "class": "sgo-action-tip",
                "condition": "canClear",
                "conditional": true,
                "children": [
                  {
                    "tag": "button",
                    "class": "sgo-input__action sgo-input__clear",
                    "children": [
                      {
                        "tag": "slot",
                        "name": "clear-icon",
                        "children": [
                          {
                            "tag": "svg",
                            "children": [
                              {
                                "tag": "path"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "tag": "span",
                        "class": "sgo-sr-only"
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "SgoTooltip",
                "class": "sgo-action-tip",
                "condition": "showPassword && type === 'password'",
                "conditional": true,
                "children": [
                  {
                    "tag": "button",
                    "class": "sgo-input__action",
                    "bindings": {
                      "disabled": "control.disabled",
                      "aria-pressed": "passwordVisible"
                    },
                    "children": [
                      {
                        "tag": "slot",
                        "name": "password-icon",
                        "children": [
                          {
                            "tag": "svg",
                            "children": [
                              {
                                "tag": "path"
                              },
                              {
                                "tag": "circle"
                              },
                              {
                                "tag": "path",
                                "condition": "passwordVisible",
                                "conditional": true
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "tag": "span",
                        "class": "sgo-sr-only"
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "span",
                "class": "sgo-input__decoration",
                "condition": "suffix || $slots.suffix",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "suffix"
                  }
                ]
              },
              {
                "tag": "span",
                "class": "sgo-input__count",
                "condition": "(showCount ?? showWordLimit) && wordLimitPosition === 'inside'",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "count"
                  }
                ]
              }
            ]
          },
          {
            "tag": "span",
            "class": "sgo-input-group__addon",
            "condition": "$slots.append",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "append"
              }
            ]
          }
        ]
      },
      {
        "tag": "span",
        "class": "sgo-input__count sgo-input__count--outside",
        "condition": "(showCount ?? showWordLimit) && wordLimitPosition === 'outside'",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "count"
          }
        ]
      },
      {
        "tag": "span",
        "class": "sgo-input__error",
        "role": "alert",
        "condition": "error && !fieldError",
        "conditional": true
      }
    ]
  }
]
```
## input/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from 'sgo-ui'
const name = ref('')
</script>

<template>
  <SgoInput v-model="name" aria-label="项目名称" placeholder="项目名称" />
  <output>{{ name }}</output>
</template>
```
## input/Appearance
```vue
<script setup lang="ts">
import { SgoInput } from 'sgo-ui'

</script>

<template>
  <SgoInput aria-label="描边输入框" placeholder="描边" />
  <SgoInput aria-label="填充输入框" variant="filled" placeholder="填充" />
  <SgoInput aria-label="无边框输入框" variant="borderless" placeholder="无边框" />
  <SgoInput aria-label="下划线输入框" variant="underlined" placeholder="下划线" />
</template>
```
## input/Autosize
```vue
<script setup lang="ts">
import { SgoInput } from 'sgo-ui'

</script>

<template>
  <SgoInput aria-label="自动增高的项目简介" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="试着输入五行文字" />
</template>
```
## input/Check
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from 'sgo-ui'
const name = ref('')
const touched = ref(false)
</script>

<template>
  <SgoInput v-model="name" aria-label="名称" placeholder="至少三个字符"
    @blur="touched = true" @input="touched = true"
    :error="touched && name.length < 3 ? '至少输入三个字符' : ''"
    :status="name.length >= 3 ? 'success' : 'default'" />
</template>
```
## input/Clear
```vue
<script setup lang="ts">
import { SgoInput } from 'sgo-ui'

</script>

<template>
  <SgoInput aria-label="悬停或聚焦时可清空" allow-clear model-value="悬停或聚焦" />
  <SgoInput aria-label="聚焦时可清空" allow-clear clear-trigger="focus" model-value="仅聚焦" />
  <SgoInput aria-label="始终显示清空按钮" allow-clear clear-trigger="always" model-value="始终显示" />
</template>
```
## input/Count
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from 'sgo-ui'
const title = ref('示例')
const positions = ['inside', 'outside'] as const
</script>

<template>
  <div class="count-example">
    <div v-for="position in positions" :key="position">
      <label :for="'count-' + position">{{ position === 'inside' ? '框内计数' : '框外计数' }}</label>
      <SgoInput v-model="title" :id="'count-' + position" width="100%"
        show-count :maxlength="20" :word-limit-position="position" />
    </div>
  </div>
</template>

<style scoped>
.count-example {
  display: grid;
  width: min(100%, 33rem);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  align-items: start;
  gap: 1rem;
}
.count-example label { display: block; margin-bottom: .5rem; font-size: .875rem }
</style>
```
## input/Customize
```vue
<script setup lang="ts">
import { SgoInput } from 'sgo-ui'

</script>

<template>
  <SgoInput aria-label="自定义字数统计" model-value="可继续编辑" show-word-limit allow-exceed :maxlength="4" :count-characters="value => Array.from(value).length">
    <template #count="{count,exceeded}">{{ exceeded ? '超出 ' + (count - 4) : count }}</template>
  </SgoInput>
  <SgoInput aria-label="自定义密码操作" type="password" model-value="secret" clearable show-password>
    <template #clear-icon>×</template>
    <template #password-icon="{visible}">{{ visible ? '隐' : '显' }}</template>
  </SgoInput>
</template>
```
## input/Digits
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from 'sgo-ui'
const code = ref('0012')
</script>
<template>
  <SgoInput prefix="No." type="number" v-model="code" :maxlength="6" aria-label="编号" clearable />
  <output>编号 {{ code }}</output>
</template>
```
## input/Email
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput, SgoButton } from 'sgo-ui'

const valid = ref(false)
const error = ref('')
function invalid(event: Event) {
  const field = event.target as HTMLInputElement
  error.value = field.validity.valueMissing ? '请输入联系邮箱' : '请输入有效的邮箱地址'
  field.focus()
}
</script>

<template>
  <form @submit.prevent="valid = true" @input="valid = false">
    <label for="contact">联系邮箱</label>
    <SgoInput id="contact" name="email" type="email" required
      :error="error" @invalid.prevent="invalid" @input="error = ''"
      autocomplete="email" placeholder="name@example.com" />
    <SgoButton html-type="submit">验证</SgoButton>
    <output aria-live="polite">{{ valid ? '邮箱格式正确' : '' }}</output>
  </form>
</template>

<style scoped>
label{font-size:.875rem;font-weight:500}
form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.625rem;width:min(100%,26rem);align-items:start}
form label,output{grid-column:1/-1;margin:0}
form :deep(.sgo-input-layout){width:100%}
output:empty{display:none}
</style>
```
## input/Focus
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput, SgoButton } from 'sgo-ui'
const field = ref<InstanceType<typeof SgoInput>>()
</script>

<template>
  <SgoInput aria-label="操作目标" ref="field" clearable model-value="选中这段文字" />
  <SgoButton @click="field?.focus()">聚焦</SgoButton>
  <SgoButton @click="field?.select()">全选</SgoButton>
  <SgoButton @click="field?.clear()">清空</SgoButton>
</template>
```
## input/Format
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from 'sgo-ui'
const code = ref('00123456')
const digits = (value: string) => value.replace(/\D/g, '')
const format = (value: string) => value.replace(/(\d{4})(?=\d)/g, '$1 ')
</script>

<template>
  <SgoInput aria-label="分组编号" v-model="code" inputmode="numeric" :parser="digits" :formatter="format" />
  <output>模型值 {{ code }}</output>
</template>
```
## input/Notes
```vue
<script setup lang="ts">
import { SgoInput } from 'sgo-ui'

</script>

<template>
  <SgoInput aria-label="项目简介" type="textarea" :rows="3" placeholder="项目简介" />
</template>
```
## input/Otp
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput, SgoButton } from 'sgo-ui'

const valid = ref(false)
const error = ref('')
function invalid(event: Event) {
  const field = event.target as HTMLInputElement
  error.value = field.validity.valueMissing ? '请输入验证码' : '请输入六位数字'
  field.focus()
}
</script>

<template>
  <form @submit.prevent="valid = true" @input="valid = false">
    <label for="otp">验证码</label>
    <SgoInput id="otp" name="code" inputmode="numeric"
      autocomplete="one-time-code" pattern="[0-9]{6}"
      required :error="error" @invalid.prevent="invalid" @input="error = ''" :maxlength="6" placeholder="六位数字" />
    <SgoButton html-type="submit">验证</SgoButton>
    <output aria-live="polite">{{ valid ? '验证码格式正确' : '' }}</output>
  </form>
</template>

<style scoped>
label{font-size:.875rem;font-weight:500}
form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.625rem;width:min(100%,26rem);align-items:start}
form label,output{grid-column:1/-1;margin:0}
form :deep(.sgo-input-layout){width:100%}
output:empty{display:none}
</style>
```
## input/Password
```vue
<script setup lang="ts">
import { SgoInput } from 'sgo-ui'

</script>

<template>
  <SgoInput type="password" aria-label="密码" autocomplete="new-password" model-value="sample" show-password clearable />
</template>
```
## input/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoInput, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref('')
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoInput :size="size" v-model="value" placeholder="输入项目名称" aria-label="项目名称" />
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## input/Slots
```vue
<script setup lang="ts">
import { SgoInput } from 'sgo-ui'

</script>

<template>
  <SgoInput aria-label="网站"><template #prepend>https://</template><template #append>.com</template></SgoInput>
  <SgoInput aria-label="金额"><template #prefix>¥</template><template #suffix>元</template></SgoInput>
</template>
```
## input/States
```vue
<script setup lang="ts">
import { SgoInput } from 'sgo-ui'

</script>

<template>
  <SgoInput aria-label="只读内容" readonly model-value="只读内容" />
  <SgoInput aria-label="禁用内容" disabled model-value="已禁用" />
</template>
```
## input/Trim
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from 'sgo-ui'

const original = ref('  Sgo UI  ')
const title = ref(original.value.trim())
const mark = (value: string) => value.replaceAll(' ', '·') || '空'
</script>

<template>
  <div class="trim-example">
    <label for="trim-title">项目名称</label>
    <SgoInput id="trim-title" v-model.trim="title" clearable
      width="100%" @input="original = $event" />
    <dl>
      <dt>最近输入</dt><dd>{{ mark(original) }}</dd>
      <dt>模型值</dt><dd>{{ mark(title) }}</dd>
    </dl>
  </div>
</template>

<style scoped>
label{font-size:.875rem;font-weight:500}
.trim-example{display:grid;gap:.65rem;width:min(100%,26rem)}
dl{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:.5rem 1.25rem;margin:0;padding:.875rem 1rem;background:var(--sgo-color-bg-container);border-radius:var(--sgo-border-radius);font-size:.875rem;line-height:1.5}
dt{color:var(--sgo-color-text-secondary)}
dd{margin:0;overflow-wrap:anywhere;font-family:ui-monospace,monospace}
</style>
```
