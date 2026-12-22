# SgoSwitch · 0.1.0-alpha.5
切换即时生效的二元设置，异步失败时恢复原值。
## 公开接口
```json
{
  "props": {
    "defaultChecked": {
      "type": "boolean | undefined",
      "required": false,
      "description": "未绑定模型时的初始值，仅初始化时读取。后续变更请使用 v-model。"
    },
    "checkedChildren": {
      "type": "string | undefined",
      "required": false,
      "description": "开启状态的轨道文字，可由同名插槽替换。"
    },
    "unCheckedChildren": {
      "type": "string | undefined",
      "required": false,
      "description": "关闭状态的轨道文字，可由同名插槽替换。"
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
    "loading": {
      "type": "Loading | undefined",
      "required": false,
      "description": "标记等待状态，完成后由调用方恢复。"
    },
    "required": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标记为必填，表单规则由 FormItem 管理。"
    },
    "modelValue": {
      "type": "boolean | undefined",
      "required": false,
      "description": "当前开关状态，true 表示已开启。"
    }
  },
  "events": [
    "change",
    "update:modelValue"
  ],
  "slots": [
    "checkedChildren",
    "default",
    "loadingIcon",
    "unCheckedChildren"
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
    "class": "sgo-switch",
    "children": [
      {
        "tag": "input",
        "role": "switch",
        "bindings": {
          "disabled": "control.disabled || isLoading",
          "aria-busy": "isLoading || undefined",
          "aria-invalid": "field?.error.value ? true : undefined",
          "aria-describedby": "describeField($attrs['aria-describedby'], field?.description.value)"
        }
      },
      {
        "tag": "span",
        "class": "sgo-switch__track",
        "aria-hidden": "true",
        "children": [
          {
            "tag": "span",
            "class": "sgo-switch__labels",
            "condition": "checkedChildren || unCheckedChildren || $slots.checkedChildren || $slots.unCheckedChildren",
            "conditional": true,
            "children": [
              {
                "tag": "span",
                "children": [
                  {
                    "tag": "slot",
                    "name": "checkedChildren"
                  }
                ]
              },
              {
                "tag": "span",
                "children": [
                  {
                    "tag": "slot",
                    "name": "unCheckedChildren"
                  }
                ]
              }
            ]
          },
          {
            "tag": "span",
            "class": "sgo-switch__thumb",
            "children": [
              {
                "tag": "slot",
                "name": "loadingIcon",
                "condition": "showLoading",
                "conditional": true,
                "children": [
                  {
                    "tag": "Spinner"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "tag": "span",
        "class": "sgo-switch__caption",
        "condition": "$slots.default",
        "conditional": true,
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
## switch/Basic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch } from 'sgo-ui'
const enabled = ref(false)
</script>

<template>
  <SgoSwitch v-model="enabled">接收通知</SgoSwitch>
</template>
```
## switch/Details
```vue
<script setup lang="ts">
import { SgoSwitch } from 'sgo-ui'
</script>
<template>
  <SgoSwitch checked-children="开启" un-checked-children="已关闭">消息通知</SgoSwitch>
</template>
```
## switch/Save
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch } from 'sgo-ui'

const enabled = ref(false)
const saving = ref(false)
const failed = ref(false)
const message = ref('')
let attempts = 0

async function save(next: boolean) {
  saving.value = true
  failed.value = false
  message.value = '正在保存'
  try {
    await new Promise(resolve => setTimeout(resolve, 800))
    if (++attempts === 1) throw new Error()
    message.value = next ? '通知已开启' : '通知已关闭'
  } catch {
    enabled.value = !next
    failed.value = true
    message.value = '保存失败，已恢复原值。请重新切换。'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="notification">
    <SgoSwitch v-model="enabled" :loading="saving" @change="save">接收通知</SgoSwitch>
    <output :class="{ failed }" aria-live="polite">{{ message }}</output>
  </div>
</template>

<style scoped>
.notification{display:grid;justify-items:start;gap:.375rem}
output{min-height:1.5em;line-height:1.5;font-size:.875rem;color:var(--sgo-color-text-secondary)}
.failed{color:var(--sgo-color-danger)}
</style>
```
## switch/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSwitch, type SgoSize } from 'sgo-ui'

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
      <SgoSwitch v-model="value" :size="size">自动保存</SgoSwitch>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## switch/States
```vue
<script setup lang="ts">
import { SgoSwitch } from 'sgo-ui'

</script>

<template>
  <SgoSwitch disabled>禁用 · 关闭</SgoSwitch>
  <SgoSwitch disabled :model-value="true">禁用 · 开启</SgoSwitch>
  <SgoSwitch loading>保存关闭状态</SgoSwitch>
  <SgoSwitch :model-value="true" loading>保存开启状态</SgoSwitch>
</template>
```
