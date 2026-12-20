# SgoRate · 0.1.0-alpha.5
选择或展示评分，适合满意度评价。
## 公开接口
```json
{
  "props": {
    "tooltips": {
      "type": "readonly string[] | undefined",
      "required": false,
      "description": "每个星级对应一条提示，半星使用所在星级的提示。"
    },
    "icon": {
      "type": "Component | undefined",
      "required": false,
      "description": "渲染图标的 Vue 组件。"
    },
    "color": {
      "type": "string | ((value: number) => string) | undefined",
      "required": false,
      "description": "自定义 CSS 颜色，优先于语义色。"
    },
    "voidColor": {
      "type": "string | undefined",
      "required": false,
      "description": "未选中评分图标的颜色。"
    },
    "clearable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提供清空当前值的入口。"
    },
    "format": {
      "type": "((score: number) => string) | undefined",
      "required": false,
      "description": "格式化展示文本，不修改底层数值。"
    },
    "max": {
      "type": "number | undefined",
      "required": false,
      "description": "可接受的上界，包含边界值。"
    },
    "half": {
      "type": "boolean | undefined",
      "required": false,
      "description": "支持以半分为单位选择。"
    },
    "readonly": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许查看当前内容，禁止编辑。"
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
    "showScore": {
      "type": "boolean | undefined",
      "required": false,
      "description": "在图标旁显示分值。"
    },
    "modelValue": {
      "type": "number | undefined",
      "required": false,
      "description": "当前分数，清空后为 0。"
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
    "tag": "span",
    "class": "sgo-rate",
    "children": [
      {
        "tag": "span",
        "class": "sgo-rate-track",
        "children": [
          {
            "tag": "span",
            "children": [
              {
                "tag": "component",
                "is": "icon??Star"
              },
              {
                "tag": "component",
                "is": "icon??Star"
              }
            ]
          },
          {
            "tag": "SgoTooltip",
            "class": "rating-tip",
            "condition": "tooltips?.[Math.ceil(score)-1] && !dismissed && (preview!==undefined || focused)",
            "conditional": true
          },
          {
            "tag": "input",
            "bindings": {
              "disabled": "control.disabled || readonly",
              "aria-describedby": "describeField($attrs['aria-describedby'], field?.description.value)",
              "aria-invalid": "field?.error.value ? true : undefined",
              "aria-valuetext": "format?.(model)??tooltips?.[Math.ceil(model)-1]"
            }
          }
        ]
      },
      {
        "tag": "span",
        "condition": "showScore",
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
## rate/Hearts
```vue
<script setup lang="ts">
import { SgoRate } from 'sgo-ui'
import { Heart } from '@lucide/vue'
const color=(n:number)=>n<3?'var(--sgo-color-warning)':n<5?'var(--sgo-color-primary)':'var(--sgo-color-success)'
</script>

<template>
  <SgoRate :icon="Heart" :color="color" show-score clearable aria-label="喜爱程度" :model-value="3"/>
</template>
```
## rate/Rate
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRate } from 'sgo-ui'
const score=ref(3.5)
</script>

<template>
  <SgoRate v-model="score" half show-score aria-label="评分"/>
  <SgoRate :model-value="4" readonly aria-label="只读评分"/>
</template>
```
## rate/Rating
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRate } from 'sgo-ui'
const score=ref(0)
const labels=['未评价','很差','较差','一般','满意','很满意']
</script>

<template>
  <SgoRate :tooltips="labels.slice(1)" v-model="score" clearable show-score :format="n=>labels[n]" aria-label="服务评价"/>
</template>
```
## rate/RatingBasic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRate } from 'sgo-ui'
const score=ref(3)
</script>

<template>
  <SgoRate v-model="score" show-score aria-label="评分"/>
</template>
```
