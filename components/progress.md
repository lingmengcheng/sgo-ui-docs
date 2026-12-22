# SgoProgress · 0.1.0-alpha.5
只读展示任务完成比例，用户调整数值用 SgoSlider。
## 公开接口
```json
{
  "props": {
    "percentage": {
      "type": "number | undefined",
      "required": false,
      "description": "完成百分比，有效区间为 0 至 100。"
    },
    "percent": {
      "type": "number | undefined",
      "required": false,
      "description": "完成百分比，优先于 percentage，默认零。"
    },
    "showInfo": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示进度说明，优先于 showText。"
    },
    "strokeColor": {
      "type": "string | undefined",
      "required": false,
      "description": "进度填充颜色，优先于 color。"
    },
    "railColor": {
      "type": "string | undefined",
      "required": false,
      "description": "剩余轨道颜色，优先于 trackColor。"
    },
    "steps": {
      "type": "number | undefined",
      "required": false,
      "description": "线形任务分段数，按最接近的整段展示。"
    },
    "rounding": {
      "type": "((value: number) => number) | undefined",
      "required": false,
      "description": "自定义进度分段的取整方法，默认四舍五入。"
    },
    "gapDegree": {
      "type": "number | undefined",
      "required": false,
      "description": "仪表盘缺口角度，默认 75 度，范围 0 到 360。"
    },
    "gapPlacement": {
      "type": "\"top\" | \"bottom\" | \"start\" | \"end\" | undefined",
      "required": false,
      "description": "仪表盘缺口位置，默认底部。"
    },
    "strokeLinecap": {
      "type": "\"square\" | \"round\" | \"butt\" | undefined",
      "required": false,
      "description": "线条端点形状，默认圆头。"
    },
    "showTooltip": {
      "type": "boolean | undefined",
      "required": false,
      "description": "交互时显示当前值提示。"
    },
    "indeterminate": {
      "type": "boolean | undefined",
      "required": false,
      "description": "无法预估完成比例时展示持续进行中的状态。"
    },
    "striped": {
      "type": "boolean | undefined",
      "required": false,
      "description": "在进度条上绘制条纹。"
    },
    "strokeWidth": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "控制进度轨道粗细。"
    },
    "format": {
      "type": "((value: number) => string) | undefined",
      "required": false,
      "description": "格式化展示文本，不修改底层数值。"
    },
    "type": {
      "type": "\"circle\" | \"line\" | \"dashboard\" | undefined",
      "required": false,
      "description": "指定线形、圆形或仪表盘外观。"
    },
    "status": {
      "type": "\"warning\" | \"success\" | \"danger\" | undefined",
      "required": false,
      "description": "语义状态，影响当前项的视觉反馈。"
    },
    "color": {
      "type": "string | ((n: number) => string) | undefined",
      "required": false,
      "description": "固定进度色或根据当前百分比返回 CSS 颜色的函数。"
    },
    "trackColor": {
      "type": "string | undefined",
      "required": false,
      "description": "未完成部分的轨道颜色。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "showText": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示百分比或 format 返回的文本。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    }
  },
  "events": [],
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
    "tag": "div",
    "role": "progressbar",
    "aria-valuemin": "0",
    "aria-valuemax": "100",
    "class": "sgo-progress",
    "bindings": {
      "tabindex": "enabled?0:undefined",
      "aria-valuetext": "!indeterminate&&format?text:undefined",
      "aria-valuenow": "indeterminate?undefined:value",
      "aria-busy": "indeterminate"
    },
    "children": [
      {
        "tag": "svg",
        "aria-hidden": "true",
        "condition": "type!=='line'",
        "conditional": true,
        "children": [
          {
            "tag": "circle"
          },
          {
            "tag": "circle"
          }
        ]
      },
      {
        "tag": "span",
        "class": "sgo-progress-steps",
        "aria-hidden": "true",
        "condition": "segments",
        "conditional": true,
        "children": [
          {
            "tag": "i"
          }
        ]
      },
      {
        "tag": "span",
        "class": "sgo-progress-bar",
        "conditional": true,
        "children": [
          {
            "tag": "span"
          }
        ]
      },
      {
        "tag": "span",
        "condition": "(showInfo ?? showText) && !indeterminate",
        "conditional": true,
        "children": [
          {
            "tag": "slot"
          }
        ]
      },
      {
        "tag": "SgoTooltip",
        "aria-hidden": "true",
        "class": "sgo-progress-tip",
        "condition": "enabled&&(keyboard||pointer!==undefined)",
        "conditional": true
      }
    ]
  }
]
```
## progress/Gauge
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoProgress, SgoSlider } from 'sgo-ui'
const usage=ref(65)
const color=(n:number)=>n>80?'var(--sgo-color-warning)':'var(--sgo-color-primary)'
</script>

<template>
  <SgoProgress type="dashboard" :gap-degree="110" gap-placement="bottom" stroke-linecap="butt" :percentage="usage" :color="color" aria-label="使用率"/>
  <SgoSlider v-model="usage" aria-label="使用率"/>
</template>
```
## progress/Progress
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSlider, SgoProgress } from 'sgo-ui'
const percent=ref(65)
</script>

<template>
  <SgoSlider v-model="percent" aria-label="进度"/>
  <SgoProgress :percentage="percent" aria-label="下载"/>
  <SgoProgress type="circle" :status="percent===100?'success':undefined" :percentage="percent" aria-label="同步"/>
</template>
```
## progress/ProgressBasic
```vue
<script setup lang="ts">
import { SgoProgress } from 'sgo-ui'

</script>

<template>
  <SgoProgress :percentage="60" aria-label="上传进度"/>
</template>
```
## progress/ProgressStatus
```vue
<script setup lang="ts">
import { SgoProgress } from 'sgo-ui'

</script>

<template>
  <div style="display:grid;gap:1rem;max-width:100%">
    <SgoProgress :percentage="100" status="success" aria-label="导入完成">完成</SgoProgress>
    <SgoProgress :percentage="70" status="warning" aria-label="导入暂停">暂停</SgoProgress>
    <SgoProgress :percentage="35" status="danger" aria-label="导入失败">失败</SgoProgress>
  </div>
</template>
```
## progress/ProgressTip
```vue
<script setup lang="ts">
import { SgoProgress } from 'sgo-ui'
const format = (value: number) => `已上传 ${value} MB / 100 MB`
</script>

<template>
  <SgoProgress :percentage="68" show-tooltip :show-text="false"
    :format="format" aria-label="文件上传" />
  <SgoProgress type="circle" :percentage="42" show-tooltip
    aria-label="同步进度" />
</template>
```
## progress/Segments
```vue
<script setup lang="ts">
import { SgoProgress } from 'sgo-ui'
</script>
<template>
  <SgoProgress :percent="60" :steps="10" aria-label="已完成批次" />
  <SgoProgress :percent="68" :steps="10" :rounding="Math.floor" :show-info="false"
    stroke-color="var(--sgo-color-success)" rail-color="var(--sgo-color-border-secondary)" aria-label="已验收批次" />
</template>
```
## progress/Task
```vue
<script setup lang="ts">
import { SgoProgress } from 'sgo-ui'

</script>

<template>
  <div style="display:grid;gap:1rem;width:20rem;max-width:100%">
    <SgoProgress striped :percentage="60" :format="n=>n/10+' / 10'" width="100%" :stroke-width="10" aria-label="导入任务"/>
    <SgoProgress :percentage="0" indeterminate width="100%" aria-label="等待服务器"/>
  </div>
</template>
```
