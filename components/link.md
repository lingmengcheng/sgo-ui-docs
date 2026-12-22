# SgoLink · 0.1.0-alpha.5
原生链接，保留浏览器导航、打开新标签页和下载行为。
## 公开接口
```json
{
  "props": {
    "href": {
      "type": "string",
      "required": true,
      "description": "目标地址。执行命令时使用 Button。"
    },
    "target": {
      "type": "string | undefined",
      "required": false,
      "description": "原生浏览上下文。_blank 在新标签页或窗口打开。"
    },
    "rel": {
      "type": "string | undefined",
      "required": false,
      "description": "当前文档与目标的关系，新窗口默认使用 noopener。"
    },
    "type": {
      "type": "SgoTextType | undefined",
      "required": false,
      "description": "链接语义色，默认使用主题主色。"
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
    "underline": {
      "type": "boolean | \"hover\" | undefined",
      "required": false,
      "description": "默认不显示。设为 hover 时，鼠标悬停和键盘聚焦时显示下划线。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁用时移除地址和键盘焦点。"
    }
  },
  "events": [
    "click"
  ],
  "slots": [
    "default",
    "prefix",
    "suffix"
  ],
  "members": [
    "blur",
    "element",
    "focus"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "a",
    "class": "sgo-link",
    "bindings": {
      "role": "control.disabled ? 'link' : undefined",
      "tabindex": "control.disabled ? -1 : undefined",
      "aria-disabled": "control.disabled || undefined"
    },
    "children": [
      {
        "tag": "span",
        "class": "prefix",
        "condition": "$slots.prefix",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "prefix"
          }
        ]
      },
      {
        "tag": "slot"
      },
      {
        "tag": "span",
        "class": "suffix",
        "condition": "$slots.suffix",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "suffix"
          }
        ]
      }
    ]
  }
]
```
## link/Basic
```vue
<script setup lang="ts">
import { SgoLink } from 'sgo-ui'
</script>
<template>
  <SgoLink href="#/button">查看按钮文档</SgoLink>
</template>
```
## link/Colors
```vue
<script setup lang="ts">
import { SgoLink } from 'sgo-ui'
</script>
<template>
  <SgoLink type="secondary" href="#/text">正文排版</SgoLink>
  <SgoLink type="success" href="#/progress">完成进度</SgoLink>
  <SgoLink color="var(--sgo-color-text-secondary)" href="#/css-api">样式参考</SgoLink>
</template>
```
## link/Disabled
```vue
<script setup lang="ts">
import { SgoLink } from 'sgo-ui'
</script>
<template>
  <SgoLink href="#/provider">全局配置</SgoLink>
  <SgoLink href="#/provider" disabled>暂不可用</SgoLink>
</template>
```
## link/External
```vue
<script setup lang="ts">
import { SgoLink } from 'sgo-ui'
import { BookOpen, ExternalLink } from '@lucide/vue'
</script>
<template>
  <SgoLink href="#/icon"
    ><template #prefix><BookOpen size="1em" aria-hidden="true" /></template>图标文档</SgoLink
  >
  <SgoLink href="https://vuejs.org/" target="_blank"
    >Vue 官网（新窗口）<template #suffix><ExternalLink size="1em" aria-hidden="true" /></template
  ></SgoLink>
</template>
```
## link/Sizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoLink, SgoRadioGroup, SgoRadio, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoLink :size="size" href="#/provider">全局配置</SgoLink>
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
## link/Underline
```vue
<script setup lang="ts">
import { SgoLink } from 'sgo-ui'
</script>
<template>
  <SgoLink href="#/input" underline>常显下划线</SgoLink>
  <SgoLink href="#/select" underline="hover">悬浮显示</SgoLink>
  <SgoLink href="#/form" :underline="false">无下划线</SgoLink>
</template>
```
