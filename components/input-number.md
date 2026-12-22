# SgoInputNumber · 0.1.0-alpha.5
输入可计算的数量，支持步长和上下限。
## 公开接口
```json
{
  "props": {
    "defaultValue": {
      "type": "number | undefined",
      "required": false,
      "description": "未绑定模型时的初始值，仅初始化时读取。后续变更请使用 v-model。"
    },
    "prefix": {
      "type": "string | undefined",
      "required": false,
      "description": "数值前的货币等标记，不参与数值解析。"
    },
    "suffix": {
      "type": "string | undefined",
      "required": false,
      "description": "数值后的单位，不参与数值解析。"
    },
    "precision": {
      "type": "number | undefined",
      "required": false,
      "description": "提交时按小数位数舍入，支持 0 到 15。输入过程中保留草稿，清空仍返回 null。"
    },
    "controls": {
      "type": "boolean | undefined",
      "required": false,
      "description": "展示递增和递减按钮。"
    },
    "allowClear": {
      "type": "boolean | undefined",
      "required": false,
      "description": "有值时可清空，清空返回 null。"
    },
    "keyboard": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许上下方向键步进，默认开启。"
    },
    "changeOnWheel": {
      "type": "boolean | undefined",
      "required": false,
      "description": "聚焦后允许滚轮步进，默认关闭。"
    },
    "controlsPosition": {
      "type": "\"right\" | \"both\" | undefined",
      "required": false,
      "description": "默认在右侧上下排列，数量选择场景可用 both 将减号和加号分置两侧。"
    },
    "min": {
      "type": "number | undefined",
      "required": false,
      "description": "可接受的下界，包含边界值。"
    },
    "max": {
      "type": "number | undefined",
      "required": false,
      "description": "可接受的上界，包含边界值。"
    },
    "step": {
      "type": "number | \"any\" | undefined",
      "required": false,
      "description": "每次调整的增量。"
    },
    "variant": {
      "type": "SgoFieldVariant | undefined",
      "required": false,
      "description": "输入外观，省略时继承提供器，默认 outlined。"
    },
    "status": {
      "type": "SgoValidationStatus | undefined",
      "required": false,
      "description": "展示字段反馈。error 标记输入无效，FormItem 校验错误优先。"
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
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "radius": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "自定义圆角，省略时沿用主题设置。"
    },
    "modelValue": {
      "type": "number | null | undefined",
      "required": false,
      "description": "数值模型，清空为 null，数字 0 是有效输入。"
    }
  },
  "events": [
    "change",
    "update:modelValue"
  ],
  "slots": [
    "prefix",
    "suffix"
  ],
  "members": [
    "blur",
    "focus",
    "input"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "span",
    "class": "sgo-input-layout sgo-number-layout",
    "children": [
      {
        "tag": "span",
        "class": "sgo-input-group",
        "children": [
          {
            "tag": "span",
            "class": "sgo-input sgo-number",
            "children": [
              {
                "tag": "span",
                "class": "sgo-number__value",
                "children": [
                  {
                    "tag": "span",
                    "class": "sgo-number__prefix",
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
                    "tag": "input",
                    "bindings": {
                      "disabled": "control.disabled",
                      "aria-invalid": "field?.error.value || status==='error' ? true : undefined",
                      "aria-describedby": "describeField($attrs['aria-describedby'], field?.description.value)"
                    }
                  },
                  {
                    "tag": "button",
                    "class": "clear-number",
                    "bindings": {
                      "aria-label": "locale.input.clear"
                    },
                    "condition": "allowClear && model != null && !readonly && !control.disabled",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "CircleX"
                      }
                    ]
                  },
                  {
                    "tag": "span",
                    "class": "sgo-number__suffix",
                    "condition": "suffix || $slots.suffix",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "suffix"
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "template",
                "condition": "controls",
                "conditional": true,
                "children": [
                  {
                    "tag": "SgoTooltip",
                    "children": [
                      {
                        "tag": "button",
                        "tabindex": "-1",
                        "bindings": {
                          "disabled": "blocked(d)",
                          "aria-label": "d < 0 ? labels.decrease : labels.increase"
                        },
                        "children": [
                          {
                            "tag": "component",
                            "aria-hidden": "true",
                            "is": "controlsPosition==='right' ? (d < 0 ? ChevronDown : ChevronUp) : (d < 0 ? Minus : Plus)"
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
  }
]
```
## number/Amount
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInputNumber } from 'sgo-ui'
const amount = ref<number | null>(-1.5)
</script>

<template>
  <SgoInputNumber v-model="amount" :step="0.5" aria-label="温度" />
  <output>{{ amount ?? '空值' }}</output>
</template>
```
## number/Controls
```vue
<script setup lang="ts">
import { SgoInputNumber } from 'sgo-ui'
</script>
<template>
  <SgoInputNumber :default-value="3" allow-clear change-on-wheel aria-label="右侧步进" />
  <SgoInputNumber controls-position="both" :default-value="5" aria-label="左右步进" />
  <SgoInputNumber :keyboard="false" :controls="false" :default-value="8" aria-label="仅输入" />
</template>
```
## number/Details
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInputNumber } from 'sgo-ui'
const price = ref<number | null>(128)
</script>
<template>
  <SgoInputNumber v-model="price" aria-label="每月预算" prefix="¥" suffix="/月" :min="0" />
  <output>{{ price ?? '未设置' }}</output>
</template>
```
## number/Price
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoInputNumber } from 'sgo-ui'
const price = ref<number | null>(12.5)
const currency = new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' })
</script>
<template>
  <SgoInputNumber v-model="price" aria-label="项目报价" :precision="2" step="any" />
  <output>{{ price == null ? '未报价' : currency.format(price) }}</output>
</template>
```
## number/Range
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInputNumber } from 'sgo-ui'
const data = ref({hours: 2 as number | null})
</script>

<template>
  <SgoForm :model="data">
    <SgoFormItem prop="hours" label="持续小时数" required>
      <SgoInputNumber v-model="data.hours" :min="1" :max="24" />
    </SgoFormItem>
  </SgoForm>
</template>
```
