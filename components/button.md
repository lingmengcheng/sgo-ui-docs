# SgoButton · 0.1.0-alpha.5
执行命令或提交表单。导航请使用 SgoLink。
## 公开接口
```json
{
  "props": {
    "ghost": {
      "type": "boolean | undefined",
      "required": false,
      "description": "深色背景上透明描边，默认白色，text 和 link 忽略此项。"
    },
    "color": {
      "type": "\"default\" | \"primary\" | \"danger\" | \"blue\" | \"purple\" | \"cyan\" | \"green\" | \"magenta\" | \"pink\" | \"red\" | \"orange\" | \"yellow\" | \"volcano\" | \"geekblue\" | \"lime\" | \"gold\" | undefined",
      "required": false,
      "description": "与 variant 一起指定预设色。单独传入 color 不生效。"
    },
    "danger": {
      "type": "boolean | undefined",
      "required": false,
      "description": "危险操作，沿用 type 对应外观。显式 color 和 variant 组合优先。"
    },
    "icon": {
      "type": "Component | undefined",
      "required": false,
      "description": "渲染图标的 Vue 组件。"
    },
    "iconPlacement": {
      "type": "\"start\" | \"end\" | undefined",
      "required": false,
      "description": "图标相对文字的位置，默认位于行首。"
    },
    "href": {
      "type": "string | undefined",
      "required": false,
      "description": "传入地址时渲染原生链接，禁用或加载时移除地址。"
    },
    "target": {
      "type": "string | undefined",
      "required": false,
      "description": "链接打开位置，仅在传入 href 时生效。"
    },
    "autoInsertSpace": {
      "type": "boolean | undefined",
      "required": false,
      "description": "为纯双汉字按钮增加视觉字距，默认继承提供器。"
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
    "variant": {
      "type": "SgoButtonVariant | undefined",
      "required": false,
      "description": "工具栏用 text，行内命令用 link。默认 outlined。"
    },
    "type": {
      "type": "SgoButtonType | undefined",
      "required": false,
      "description": "常用外观简写。仅当本按钮同时传入 color 和 variant 时才覆盖整组预设。原生类型使用 htmlType。"
    },
    "shape": {
      "type": "SgoButtonShape | undefined",
      "required": false,
      "description": "按钮形状。仅图标的圆形按钮需提供可访问名称。"
    },
    "block": {
      "type": "boolean | undefined",
      "required": false,
      "description": "撑满可用宽度。"
    },
    "htmlType": {
      "type": "\"button\" | \"submit\" | \"reset\" | undefined",
      "required": false,
      "description": "原生按钮类型。默认 button，不触发表单提交。"
    }
  },
  "events": [
    "click"
  ],
  "slots": [
    "default",
    "icon",
    "loadingIcon"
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
    "tag": "component",
    "class": "sgo-button",
    "bindings": {
      "aria-busy": "pending || undefined",
      "aria-disabled": "link && blocked ? true : undefined",
      "role": "link && blocked ? 'link' : undefined",
      "tabindex": "link && blocked ? -1 : undefined",
      "disabled": "!link && blocked ? true : undefined"
    },
    "is": "link ? 'a' : 'button'",
    "children": [
      {
        "tag": "span",
        "class": "sgo-button__content",
        "children": [
          {
            "tag": "span",
            "class": "sgo-button__prefix",
            "aria-hidden": "true",
            "condition": "busy || $slots.icon || icon",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "loadingIcon",
                "condition": "busy",
                "conditional": true,
                "children": [
                  {
                    "tag": "Spinner"
                  }
                ]
              },
              {
                "tag": "slot",
                "name": "icon",
                "conditional": true,
                "children": [
                  {
                    "tag": "component",
                    "condition": "icon",
                    "is": "icon",
                    "conditional": true
                  }
                ]
              }
            ]
          },
          {
            "tag": "Caption",
            "condition": "!busy || shape !== 'circle'",
            "conditional": true
          }
        ]
      }
    ]
  }
]
```
## button/Basic
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <SgoButton type="primary">新建项目</SgoButton>
  <SgoButton>导入项目</SgoButton>
</template>
```
## button/Block
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <div class="stack">
    <SgoButton style="width:160px">固定宽度</SgoButton>
    <SgoButton block>占满容器</SgoButton>
  </div>
</template>

<style scoped>
.stack { display: grid; width: min(100%, 26rem); gap: .75rem; justify-items: start }
</style>
```
## button/Color
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'

const colors = { default: '默认', primary: '主色', danger: '危险', blue: '蓝色', green: '绿色', purple: '紫色' }
const variants = { solid: '实心', outlined: '描边', dashed: '虚线', filled: '填充', text: '文字', link: '链接' }
</script>

<template>
  <div class="palette">
    <div v-for="(title, variant) in variants" :key="variant" class="line">
      <span>{{ title }}</span>
      <div class="swatches">
        <SgoButton v-for="(name, color) in colors" :key="color" :color="color" :variant="variant">{{ name }}</SgoButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.palette { container-type: inline-size; width: 100%; display: grid; gap: 1rem }
.line { display: grid; grid-template-columns: 4rem 1fr; align-items: center }
span { color: var(--sgo-color-text-secondary); font-size: .8125rem }
.swatches { display: grid; grid-template-columns: repeat(6, 1fr); justify-items: center; max-width: 31rem; gap: .75rem .25rem }
@container (max-width: 30rem) {
  .line { grid-template-columns: 1fr; gap: .5rem }
  .swatches { grid-template-columns: repeat(3, 1fr) }
}
</style>
```
## button/Custom
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'

const colors = ['blue', 'purple', 'cyan', 'green', 'magenta', 'pink', 'red', 'orange', 'yellow', 'volcano', 'geekblue', 'lime', 'gold'] as const
</script>

<template>
  <SgoButton v-for="color in colors" :key="color" :color="color" variant="outlined">{{ color }}</SgoButton>
</template>
```
## button/Danger
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <SgoButton danger>移除</SgoButton>
  <SgoButton type="primary" danger>永久删除</SgoButton>
  <SgoButton type="text" danger>撤销授权</SgoButton>
  <SgoButton type="link" danger>退出项目</SgoButton>
  <SgoButton danger color="blue" variant="outlined">查看详情</SgoButton>
</template>
```
## button/Disabled
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
const variants = ['solid', 'outlined', 'dashed', 'filled', 'text', 'link'] as const
</script>

<template>
  <div class="comparison">
    <div v-for="variant in variants" :key="variant">
      <SgoButton color="primary" :variant="variant">可用</SgoButton>
      <SgoButton color="primary" :variant="variant" disabled>禁用</SgoButton>
    </div>
  </div>
</template>

<style scoped>
.comparison { display: flex; flex-wrap: wrap; gap: 1rem }
.comparison > div { display: grid; justify-items: center; gap: .75rem }
</style>
```
## button/Fallback
```vue
<script setup lang="ts">
import { SgoButton, SgoSpaceCompact } from 'sgo-ui'
</script>

<template>
  <SgoButton color="danger">只传颜色</SgoButton>
  <SgoButton variant="solid">只传 solid</SgoButton>
  <SgoButton variant="filled">只传 filled</SgoButton>
  <SgoSpaceCompact color="green" variant="outlined" aria-label="按钮组优先级">
    <SgoButton>继承</SgoButton>
    <SgoButton type="primary">预设</SgoButton>
    <SgoButton color="danger" variant="filled">覆盖</SgoButton>
  </SgoSpaceCompact>
</template>
```
## button/Focus
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
import { ref, useTemplateRef } from 'vue'
const download = useTemplateRef<InstanceType<typeof SgoButton>>('download')
const active = ref(false)
</script>

<template>
  <SgoButton ref="download" color="primary" variant="solid" @focus="active = true" @blur="active = false"
    @keydown.esc="download?.blur()">下载文件</SgoButton>
  <SgoButton @click="download?.focus({ preventScroll: true })">聚焦下载按钮</SgoButton>
  <output>{{ active ? download?.element?.textContent + '已聚焦' : '未聚焦' }}</output>
</template>
```
## button/Ghost
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <div class="cover">
    <SgoButton ghost>预览</SgoButton>
    <SgoButton variant="outlined" ghost color="primary">编辑</SgoButton>
    <SgoButton variant="outlined" ghost color="danger">删除</SgoButton>
    <SgoButton ghost disabled>归档</SgoButton>
  </div>
</template>

<style scoped>
.cover {
  display: flex;
  flex-wrap: wrap;
  gap: .75rem;
  width: 100%;
  padding: 1.5rem;
  border-radius: var(--sgo-border-radius);
  background: linear-gradient(115deg, #151921, #30282b);
}
</style>
```
## button/Icon
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
import { Download, Share2, Ellipsis } from '@lucide/vue'
</script>

<template>
  <SgoButton color="primary" variant="solid" :icon="Download">下载</SgoButton>
  <SgoButton :icon="Share2">分享</SgoButton>
  <SgoButton variant="text" :icon="Ellipsis" aria-label="更多操作" />
</template>
```
## button/IconMotion
```vue
<script setup lang="ts">
import { ArrowLeft, ArrowRight, Search, Upload, X } from '@lucide/vue'
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <SgoButton type="text" shape="circle" aria-label="关闭">
    <template #icon><X class="sgo-hover-pop" aria-hidden="true" /></template>
  </SgoButton>
  <SgoButton>
    <template #icon>
      <ArrowLeft class="sgo-hover-nudge" style="--sgo-hover-distance: -3px" aria-hidden="true" />
    </template>
    上一步
  </SgoButton>
  <SgoButton icon-placement="end">
    下一步
    <template #icon><ArrowRight class="sgo-hover-nudge" aria-hidden="true" /></template>
  </SgoButton>
  <SgoButton>
    <template #icon><Upload class="sgo-hover-lift" aria-hidden="true" /></template>
    上传
  </SgoButton>
  <SgoButton>
    <template #icon><Search class="sgo-hover-zoom" aria-hidden="true" /></template>
    搜索
  </SgoButton>
</template>
```
## button/Loading
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { RefreshCw } from '@lucide/vue'
import { SgoButton } from 'sgo-ui'
import { SgoSwitch } from 'sgo-ui'

const busy = ref(false)
</script>

<template>
  <SgoSwitch v-model="busy">加载中</SgoSwitch>
  <SgoButton color="primary" variant="solid" :icon="RefreshCw" :loading="busy">刷新</SgoButton>
</template>
```
## button/LoadingIcon
```vue
<script setup lang="ts">
import { Hourglass } from '@lucide/vue'
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <SgoButton loading>默认</SgoButton>
  <SgoButton :loading="{ indicator: 'orbit' }">四点旋转</SgoButton>
  <SgoButton loading>
    <template #loadingIcon><Hourglass aria-hidden="true" /></template>
    插槽
  </SgoButton>
</template>
```
## button/NativeType
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton } from 'sgo-ui'

const type = ref('button')
function inspect(event: MouseEvent) {
  if (event.currentTarget instanceof HTMLButtonElement) type.value = event.currentTarget.type
}
</script>

<template>
  <SgoButton html-type="button" @click="inspect">button</SgoButton>
  <SgoButton html-type="submit" @click="inspect">submit</SgoButton>
  <SgoButton html-type="reset" @click="inspect">reset</SgoButton>
  <code aria-live="polite">type="{{ type }}"</code>
</template>
```
## button/Navigate
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <SgoButton type="primary" href="#/guide">快速开始</SgoButton>
  <SgoButton href="https://vuejs.org/" target="_blank">Vue 文档</SgoButton>
  <SgoButton href="#/guide" disabled>暂不可用</SgoButton>
</template>
```
## button/Presets
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <SgoButton type="primary">主要按钮</SgoButton>
  <SgoButton type="default">默认按钮</SgoButton>
  <SgoButton type="dashed">添加一项</SgoButton>
  <SgoButton type="text">文字按钮</SgoButton>
  <SgoButton type="link">查看详情</SgoButton>
</template>
```
## button/Priority
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <div class="comparison">
    <div><SgoButton type="primary">删除</SgoButton><code>type="primary"</code></div>
    <div><SgoButton type="primary" color="danger">删除</SgoButton><code>只加 color="danger"</code></div>
    <div><SgoButton type="primary" variant="outlined">删除</SgoButton><code>只加 variant="outlined"</code></div>
    <div><SgoButton type="primary" color="danger" variant="outlined">删除</SgoButton><code>同时加 color="danger" variant="outlined"</code></div>
  </div>
</template>

<style scoped>
.comparison { display: grid; gap: .9rem; min-width: 0 }
.comparison > div { display: flex; gap: 1rem; align-items: center }
code { font-size: .8125rem; color: var(--sgo-color-text-secondary); overflow-wrap: anywhere }
</style>
```
## button/Shape
```vue
<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <SgoButton shape="default" :icon="Plus">圆角</SgoButton>
  <SgoButton shape="round" :icon="Plus">胶囊</SgoButton>
  <SgoButton :icon="Plus" aria-label="新增" />
  <SgoButton shape="circle" :icon="Plus" aria-label="新增（圆形）" />
</template>
```
## button/Sizes
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
import { ref } from 'vue'
import { Search, Plus } from '@lucide/vue'
import { SgoRadioGroup, SgoRadio, type SgoSize } from 'sgo-ui'

const sizes = { small: '小号', medium: '中号', large: '大号' }
const size = ref<SgoSize>('medium')
</script>

<template>
  <div class="sizes">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="预览尺寸">
      <SgoRadio v-for="(label, item) in sizes" :key="String(item)" :value="item">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoButton :size="size" color="primary" variant="solid" :icon="Search">搜索</SgoButton>
      <SgoButton :size="size">筛选</SgoButton>
      <SgoButton :size="size" shape="circle" aria-label="新增" :icon="Plus" />
    </div>
  </div>
</template>

<style scoped>
.sizes { display: grid; justify-items: start; gap: 1rem }
.sample { display: flex; align-items: center; flex-wrap: wrap; min-height: 3rem; gap: .75rem }
</style>
```
## button/Slots
```vue
<script setup lang="ts">
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <SgoButton>
    <template #icon><ArrowLeft aria-hidden="true" /></template>
    上一步
  </SgoButton>
  <SgoButton icon-placement="end" color="primary" variant="solid">
    下一步
    <template #icon><ArrowRight aria-hidden="true" /></template>
  </SgoButton>
</template>
```
## button/Space
```vue
<script setup lang="ts">
import { SgoButton, SgoConfigProvider } from 'sgo-ui'
</script>

<template>
  <SgoButton type="primary">保存</SgoButton>
  <SgoButton :auto-insert-space="false">保存</SgoButton>
  <SgoConfigProvider :button="{ autoInsertSpace: false }">
    <SgoButton>取消</SgoButton>
  </SgoConfigProvider>
</template>
```
## button/Type
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { AlignLeft, AlignCenter, AlignRight } from '@lucide/vue'
import { SgoButton } from 'sgo-ui'

const positions = { left: AlignLeft, center: AlignCenter, right: AlignRight }
const labels = { left: '左对齐', center: '居中', right: '右对齐' }
const align = ref<keyof typeof positions>('center')
</script>

<template>
  <div class="editor">
    <div role="group" aria-label="文字对齐">
      <SgoButton v-for="(icon, key) in positions" :key="key" :icon="icon"
        :aria-label="labels[key]" :aria-pressed="align === key"
        :variant="align === key ? 'outlined' : 'text'" color="primary"
        @click="align = key" />
    </div>
    <p :style="{ textAlign: align }">山色入窗，光落纸上。</p>
    <div>当前为{{ labels[align] }}，<SgoButton variant="link" color="primary"
      @click="align = 'left'">恢复左对齐</SgoButton></div>
  </div>
</template>

<style scoped>
.editor { width: min(100%, 30rem); font-size: .875rem }
[role="group"] { display: flex; gap: .4rem }
p { margin: .75rem 0; background: var(--sgo-color-bg-container); padding: 1.25rem .75rem; font: 1.125rem/1.6 serif }
</style>
```
## button/Variants
```vue
<script setup lang="ts">
import { SgoButton } from 'sgo-ui'
</script>

<template>
  <SgoButton color="primary" variant="solid">实心按钮</SgoButton>
  <SgoButton color="primary" variant="outlined">描边按钮</SgoButton>
  <SgoButton color="primary" variant="dashed">虚线按钮</SgoButton>
  <SgoButton color="primary" variant="filled">填充按钮</SgoButton>
  <SgoButton color="primary" variant="text">文字按钮</SgoButton>
  <SgoButton color="primary" variant="link">链接按钮</SgoButton>
</template>
```
## button/Wait
```vue
<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { RefreshCw } from '@lucide/vue'
import { SgoButton } from 'sgo-ui'

const busy = ref(false)
const result = ref('选择等待时长')
let timer: number

function run(ms: number) {
  busy.value = true
  result.value = '等待中…'
  timer = window.setTimeout(() => {
    busy.value = false
    result.value = ms + 'ms · 已完成'
  }, ms)
}
onUnmounted(() => window.clearTimeout(timer))
</script>

<template>
  <SgoButton color="primary" variant="solid" :icon="RefreshCw"
    :loading="busy && { delay: 300 }"
    @click="run(100)">100ms</SgoButton>
  <SgoButton :icon="RefreshCw" :loading="busy && { delay: 300 }" @click="run(1800)">
    1800ms
  </SgoButton>
  <span aria-live="polite">{{ result }}</span>
</template>

<style scoped>
span { width: 100%; text-align: center; font-size: .875rem }
</style>
```
