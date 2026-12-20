# SgoText · 0.1.0-alpha.5
非交互文本，支持语义标签、排版和多行截断。
## 公开接口
```json
{
  "props": {
    "tag": {
      "type": "\"small\" | \"span\" | \"p\" | \"strong\" | \"em\" | \"mark\" | \"del\" | \"ins\" | \"code\" | \"kbd\" | \"sub\" | \"sup\" | undefined",
      "required": false,
      "description": "选择与内容含义一致的原生标签。"
    },
    "type": {
      "type": "SgoTextType | undefined",
      "required": false,
      "description": "文本语义色，默认跟随父元素的文字颜色。"
    },
    "color": {
      "type": "string | undefined",
      "required": false,
      "description": "自定义 CSS 颜色，优先于语义色。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "数字按 px 处理，百分比相对父容器。"
    },
    "truncated": {
      "type": "boolean | undefined",
      "required": false,
      "description": "单行省略，开启时需有可用宽度约束。"
    },
    "lineClamp": {
      "type": "number | undefined",
      "required": false,
      "description": "正整数，优先于 truncated。仅裁剪视觉内容，原文仍在 DOM 中。"
    },
    "expandable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "配合多行省略使用，仅在文本实际溢出时提供展开与收起操作。"
    },
    "expanded": {
      "type": "boolean | undefined",
      "required": false,
      "description": "可用 v-model:expanded 在外部控制展开状态。"
    }
  },
  "events": [
    "update:expanded"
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
    "tag": "component",
    "class": "sgo-text",
    "is": "tag",
    "children": [
      {
        "tag": "button",
        "class": "sgo-text__toggle folded",
        "aria-expanded": "false",
        "bindings": {
          "disabled": "control.disabled"
        },
        "condition": "interactive && overflow && !expanded",
        "conditional": true,
        "children": [
          {
            "tag": "ChevronDown",
            "aria-hidden": "true"
          }
        ]
      },
      {
        "tag": "slot"
      },
      {
        "tag": "button",
        "class": "sgo-text__toggle",
        "aria-expanded": "true",
        "bindings": {
          "disabled": "control.disabled"
        },
        "condition": "interactive && overflow && expanded",
        "conditional": true,
        "children": [
          {
            "tag": "ChevronDown",
            "aria-hidden": "true"
          }
        ]
      }
    ]
  }
]
```
## text/Basic
```vue
<script setup lang="ts">
import { SgoText } from 'sgo-ui'
</script>
<template>
  <SgoText>项目概览</SgoText>
  <SgoText type="secondary">更新于 10 分钟前</SgoText>
</template>
```
## text/Colors
```vue
<script setup lang="ts">
import { SgoText } from 'sgo-ui'
</script>
<template>
  <SgoText tag="strong">当前版本</SgoText>
  <SgoText type="success">已发布</SgoText>
  <SgoText type="warning">待审核</SgoText>
  <SgoText type="danger">发布失败</SgoText>
  <SgoText type="secondary">草稿</SgoText>
</template>
```
## text/Multi
```vue
<script setup lang="ts">
import { SgoText } from 'sgo-ui'
</script>
<template>
  <SgoText tag="p" width="22rem" :line-clamp="2" expandable
    >全局配置可以统一管理组件的尺寸、语言和主题。嵌套提供器只覆盖当前区域指定的配置，其余选项继续继承上层设置。组件上显式设置的尺寸优先于全局尺寸。</SgoText
  >
</template>
```
## text/Single
```vue
<script setup lang="ts">
import { SgoText, SgoTooltip } from 'sgo-ui'
const name = '设计系统组件库使用规范与无障碍验收清单.pdf'
</script>
<template>
  <SgoTooltip :content="name"
    ><SgoText truncated :width="200" tabindex="0">{{ name }}</SgoText></SgoTooltip
  >
</template>
```
## text/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoText, SgoRadioGroup, SgoRadio, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoText :size="size">组件使用指南</SgoText>
    </div>
  </div>
</template>

<style scoped>
.size-demo {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
  gap: 1.25rem;
  width: 100%;
}
.sample {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  width: 100%;
  min-height: 2.5rem;
}
</style>
```
## text/Tags
```vue
<script setup lang="ts">
import { SgoText } from 'sgo-ui'
</script>
<template>
  <SgoText tag="strong">重要提示</SgoText>
  <SgoText tag="em">特别说明</SgoText>
  <SgoText tag="mark">匹配结果</SgoText>
  <SgoText tag="del">旧版</SgoText>
  <SgoText tag="ins">新版</SgoText>
  <SgoText tag="code">npm install sgo-ui</SgoText>
</template>
```
