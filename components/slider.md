# SgoSlider · 0.1.0-alpha.5
在给定范围内拖动选择数值，精确录入可配合 SgoInputNumber。
## 公开接口
```json
{
  "props": {
    "defaultValue": {
      "type": "number | [number, number] | undefined",
      "required": false,
      "description": "未绑定模型时的初始值，仅初始化时读取。后续变更请使用 v-model。"
    },
    "showStops": {
      "type": "boolean | undefined",
      "required": false,
      "description": "根据步长显示停靠点。"
    },
    "showInput": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提供数值输入入口。"
    },
    "vertical": {
      "type": "boolean | undefined",
      "required": false,
      "description": "改为纵向排列。"
    },
    "reverse": {
      "type": "boolean | undefined",
      "required": false,
      "description": "反转轨道、刻度、拖动与悬停提示的数值方向。"
    },
    "keyboard": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否允许键盘调整数值，默认允许。"
    },
    "dots": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示步点，优先于 showStops。"
    },
    "included": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示已选范围的底色，默认开启。"
    },
    "height": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "高度。数字按 px 处理，也可指定 CSS 长度。"
    },
    "marks": {
      "type": "Record<number, string> | undefined",
      "required": false,
      "description": "按数值位置展示自定义刻度说明。"
    },
    "showTooltip": {
      "type": "boolean | undefined",
      "required": false,
      "description": "交互时显示当前值提示。"
    },
    "range": {
      "type": "boolean | undefined",
      "required": false,
      "description": "双滑块模式，模型为两个端点组成的数组。"
    },
    "format": {
      "type": "((value: number) => string) | undefined",
      "required": false,
      "description": "格式化展示文本，不修改底层数值。"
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
      "type": "number | undefined",
      "required": false,
      "description": "每次调整的增量。"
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
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "showValue": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示当前值的文本。"
    },
    "modelValue": {
      "type": "Value | undefined",
      "required": false,
      "description": "单值为数字，范围模式为按升序排列的两个端点。"
    }
  },
  "events": [
    "change",
    "input",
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
    "class": "sgo-slider",
    "children": [
      {
        "tag": "span",
        "class": "sgo-slider-track",
        "children": [
          {
            "tag": "span",
            "class": "sgo-slider-fill",
            "condition": "included",
            "conditional": true
          },
          {
            "tag": "i",
            "class": "sgo-stop"
          },
          {
            "tag": "small",
            "class": "sgo-tick"
          },
          {
            "tag": "span",
            "class": "sgo-slider-tip-axis",
            "aria-hidden": "true",
            "condition": "tip!==undefined",
            "conditional": true,
            "children": [
              {
                "tag": "SgoTooltip",
                "class": "sgo-slider-tip"
              }
            ]
          },
          {
            "tag": "input",
            "bindings": {
              "aria-label": "range?[$attrs['aria-label'],i?locale.slider?.upper??'Max':locale.slider?.lower??'Min'].join(' ').trim():$attrs['aria-label'] as string",
              "aria-orientation": "vertical?'vertical':'horizontal'",
              "aria-describedby": "describeField($attrs['aria-describedby'], field?.description.value)",
              "aria-invalid": "field?.error.value ? true : undefined",
              "aria-valuetext": "format?.(v)",
              "disabled": "control.disabled"
            }
          }
        ]
      },
      {
        "tag": "SgoInputNumber",
        "bindings": {
          "aria-labelledby": "field ? field.id+'-label' : undefined",
          "aria-describedby": "field?.description.value",
          "disabled": "control.disabled",
          "aria-label": "$attrs['aria-label'] as string"
        },
        "condition": "showInput&&!range",
        "conditional": true
      },
      {
        "tag": "output",
        "condition": "showValue",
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
## slider/Marks
```vue
<script setup lang="ts">
import { SgoSlider } from 'sgo-ui'

</script>

<template>
  <SgoSlider :default-value="50" :marks="{0:'低',50:'中',100:'高'}" show-tooltip aria-label="强度"/>
</template>
```
## slider/Precise
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSlider } from 'sgo-ui'
const amount=ref(40)
</script>

<template>
  <SgoSlider v-model="amount" width="24rem" :step="10" show-input show-stops aria-label="额度"/>
</template>
```
## slider/Range
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSlider } from 'sgo-ui'
const price=ref<[number,number]>([20,80])
</script>

<template>
  <SgoSlider show-tooltip v-model="price" range :step="5" width="24rem" :format="n=>'¥'+n" show-value aria-label="价格"/>
</template>
```
## slider/Reverse
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSlider } from 'sgo-ui'
const distance = ref(30)
</script>
<template>
  <SgoSlider v-model="distance" reverse dots :step="10" show-tooltip show-value
    :marks="{0:'近',100:'远'}" aria-label="距离" />
</template>
```
## slider/Slider
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSlider } from 'sgo-ui'
const volume=ref(40)
</script>

<template>
  <SgoSlider v-model="volume" :step="5" show-value aria-label="音量"/>
</template>
```
## slider/VerticalSlider
```vue
<script setup lang="ts">
import { SgoSlider } from 'sgo-ui'

</script>

<template>
  <SgoSlider show-tooltip vertical show-value :default-value="60" aria-label="音量"/>
</template>
```
