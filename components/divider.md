# SgoDivider · 0.1.0-alpha.5
分隔同一页面中的内容或操作区域。
## 公开接口
```json
{
  "props": {
    "direction": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "内容排列方向。"
    },
    "orientation": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "主轴方向，优先于 direction。"
    },
    "align": {
      "type": "\"right\" | \"left\" | \"center\" | undefined",
      "required": false,
      "description": "内容在可用空间内的对齐方式。"
    },
    "lineStyle": {
      "type": "\"solid\" | \"dashed\" | \"dotted\" | \"double\" | undefined",
      "required": false,
      "description": "分隔线样式。"
    },
    "color": {
      "type": "string | undefined",
      "required": false,
      "description": "自定义 CSS 颜色，优先于语义色。"
    },
    "vertical": {
      "type": "boolean | undefined",
      "required": false,
      "description": "行内垂直分隔，开启时优先于 orientation。"
    },
    "titlePlacement": {
      "type": "\"start\" | \"end\" | \"center\" | undefined",
      "required": false,
      "description": "标题相对起止位置。"
    },
    "variant": {
      "type": "\"solid\" | \"dashed\" | \"dotted\" | undefined",
      "required": false,
      "description": "线条样式，优先于 dashed 与 lineStyle。"
    },
    "dashed": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用虚线。"
    },
    "plain": {
      "type": "boolean | undefined",
      "required": false,
      "description": "标题使用正文字号和字重。"
    },
    "thickness": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "线条粗细，数字按 px 处理。"
    },
    "length": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "沿分隔线方向的长度。"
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
    "role": "separator",
    "class": "sgo-divider",
    "bindings": {
      "aria-orientation": "axis"
    },
    "children": [
      {
        "tag": "span",
        "condition": "axis === 'horizontal' && $slots.default",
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
## divider/DivideBasic
```vue
<script setup lang="ts">
import { SgoDivider } from 'sgo-ui'
</script>

<template>
  <div style="width: 100%">基本信息<SgoDivider />联系方式</div>
</template>
```
## divider/DivideColor
```vue
<script setup lang="ts">
import { SgoDivider } from 'sgo-ui'
</script>

<template>
  <SgoDivider color="var(--sgo-color-primary)" :thickness="2" length="80%" style="margin-block:1rem">已阅读</SgoDivider>
</template>
```
## divider/DivideTitle
```vue
<script setup lang="ts">
import { SgoDivider } from 'sgo-ui'
</script>

<template>
  <div style="width: 100%">
    <SgoDivider title-placement="start">基本信息</SgoDivider>
    <SgoDivider dashed plain>更多设置</SgoDivider>
    <SgoDivider title-placement="end" variant="dotted">结束</SgoDivider>
  </div>
</template>
```
## divider/DivideVertical
```vue
<script setup lang="ts">
import { SgoDivider } from 'sgo-ui'
</script>

<template>
  <div>
    今天<SgoDivider vertical length="1.2em" />本周<SgoDivider
      vertical
      length="1.2em"
    />本月
  </div>
</template>
```
