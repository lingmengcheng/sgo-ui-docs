# SgoIcon · 0.1.0-alpha.5
统一 SVG 图标尺寸、颜色、旋转与无障碍名称。
## 公开接口
```json
{
  "props": {
    "icon": {
      "type": "Component | undefined",
      "required": false,
      "description": "按需传入图标组件。默认插槽优先，可替换为内联 SVG。"
    },
    "name": {
      "type": "string | undefined",
      "required": false,
      "description": "从最近的 ConfigProvider 查找业务图标，只解析显式注册的名称。"
    },
    "symbol": {
      "type": "string | undefined",
      "required": false,
      "description": "当前文档内的 SVG symbol 标识，可省略前缀 #。"
    },
    "status": {
      "type": "SgoColorName | undefined",
      "required": false,
      "description": "语义色随主题切换，显式 color 优先。"
    },
    "flip": {
      "type": "\"horizontal\" | \"vertical\" | \"both\" | undefined",
      "required": false,
      "description": "镜像后再旋转，适用于具有方向含义的图形。"
    },
    "size": {
      "type": "string | number | undefined",
      "required": false,
      "description": "默认跟随文字。支持尺寸档位、像素值和 CSS 长度。"
    },
    "color": {
      "type": "string | undefined",
      "required": false,
      "description": "省略时继承周围文字颜色。"
    },
    "strokeWidth": {
      "type": "number | undefined",
      "required": false,
      "description": "只在显式设置时覆盖 SVG 的线宽，保留实心图形。"
    },
    "rotate": {
      "type": "number | undefined",
      "required": false,
      "description": "顺时针旋转角度，单位为度。"
    },
    "spin": {
      "type": "boolean | undefined",
      "required": false,
      "description": "启用旋转动画，遵循系统减少动态效果设置。"
    },
    "label": {
      "type": "string | undefined",
      "required": false,
      "description": "独立表达含义时提供。装饰图标默认对辅助技术隐藏。"
    }
  },
  "events": [],
  "slots": [
    "default",
    "fallback"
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
    "class": "sgo-icon",
    "bindings": {
      "role": "labelText ? 'img' : undefined",
      "aria-label": "labelText",
      "aria-hidden": "labelText ? undefined : 'true'"
    },
    "children": [
      {
        "tag": "slot",
        "children": [
          {
            "tag": "component",
            "aria-hidden": "true",
            "condition": "glyph",
            "is": "glyph",
            "conditional": true
          },
          {
            "tag": "svg",
            "aria-hidden": "true",
            "condition": "symbolHref",
            "conditional": true,
            "children": [
              {
                "tag": "use"
              }
            ]
          },
          {
            "tag": "slot",
            "name": "fallback",
            "conditional": true
          }
        ]
      }
    ]
  }
]
```
## icon/Custom
```vue
<script setup lang="ts">
import { SgoIcon } from 'sgo-ui'
</script>
<template>
  <SgoIcon :size="32" color="var(--sgo-color-primary)" label="图层">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
      <path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" />
    </svg>
  </SgoIcon>
  <SgoIcon size="2rem" color="var(--sgo-color-success)" label="统计">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 12h4v9H3zm7-9h4v18h-4zm7 5h4v13h-4z" /></svg>
  </SgoIcon>
</template>
```
## icon/IconBasic
```vue
<script setup lang="ts">
import { Search, Bell, CalendarDays, Folder } from '@lucide/vue'
import { SgoIcon } from 'sgo-ui'
</script>
<template>
  <span
    v-for="(icon, name) in { 搜索: Search, 通知: Bell, 日历: CalendarDays, 文件: Folder }"
    :key="name"
    class="entry"
  >
    <SgoIcon :icon="icon" :size="20" />{{ name }}
  </span>
</template>
<style scoped>
.entry {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}
</style>
```
## icon/IconMotion
```vue
<script setup lang="ts">
import { CornerUpRight, LoaderCircle } from '@lucide/vue'
import { SgoIcon } from 'sgo-ui'
</script>
<template>
  <SgoIcon :icon="CornerUpRight" size="large" label="向右转" />
  <SgoIcon :icon="CornerUpRight" size="large" flip="horizontal" label="向左转" />
  <SgoIcon :icon="CornerUpRight" size="large" :rotate="90" label="向下转" />
  <span role="status"><SgoIcon :icon="LoaderCircle" spin color="var(--sgo-color-primary)" /> 正在同步</span>
</template>
```
## icon/IconSizes
```vue
<script setup lang="ts">
import { Search, Bell, Settings2 } from '@lucide/vue'
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoIcon, type SgoSize } from 'sgo-ui'
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>
<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="图标尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoIcon :size="size"><Search /></SgoIcon>
      <SgoIcon :size="size"><Bell /></SgoIcon>
      <SgoIcon :size="size"><Settings2 /></SgoIcon>
    </div>
  </div>
</template>
<style scoped>
.size-demo {
  display: grid;
  gap: 1rem;
}
.sample {
  display: flex;
  align-items: center;
  gap: 1rem;
}
</style>
```
## icon/Named
```vue
<script setup lang="ts">
import { Folder, FolderOpen, File, CircleHelp } from '@lucide/vue'
import { SgoIcon, SgoConfigProvider } from 'sgo-ui'
const icons = { folder: Folder, file: File }
</script>
<template>
  <SgoConfigProvider :icons="icons" class="library">
    <span><SgoIcon name="folder" /> 项目目录</span>
    <SgoConfigProvider :icons="{ folder: FolderOpen }">
      <span><SgoIcon name="folder" status="primary" /> 已展开目录</span>
      <span><SgoIcon name="file" /> 继承文件图标</span>
    </SgoConfigProvider>
    <span
      ><SgoIcon name="unknown"
        ><template #fallback><CircleHelp /></template
      ></SgoIcon>
      未知类型</span
    >
  </SgoConfigProvider>
</template>
<style scoped>
.library,
.library .sgo-provider {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  font-size: 0.875rem;
}
.library span {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
}
</style>
```
## icon/Sprite
```vue
<script setup lang="ts">
import { useId } from 'vue'
import { SgoIcon } from 'sgo-ui'
const id = useId() + '-bookmark'
</script>
<template>
  <svg width="0" height="0" aria-hidden="true" style="position: absolute">
    <symbol :id="id" viewBox="0 0 24 24"><path d="M5 3h14v18l-7-4-7 4z" /></symbol>
  </svg>
  <SgoIcon :symbol="id" status="primary" size="large" label="书签" />
  <SgoIcon :symbol="id" status="success" size="large" label="已归档" />
</template>
```
## icon/Stroke
```vue
<script setup lang="ts">
import { PenLine } from '@lucide/vue'
import { SgoIcon } from 'sgo-ui'
</script>
<template>
  <span v-for="weight in [1, 1.5, 2, 2.5]" :key="weight" class="pen">
    <SgoIcon :icon="PenLine" :size="26" :stroke-width="weight" />{{ weight }}
  </span>
</template>
<style scoped>
.pen {
  display: inline-grid;
  justify-items: center;
  gap: 0.5rem;
  min-width: 3rem;
  color: var(--sgo-color-text);
  font-size: 0.8rem;
}
</style>
```
## icon/Tones
```vue
<script setup lang="ts">
import { CircleCheck, TriangleAlert, CircleX, Info } from '@lucide/vue'
import { SgoIcon } from 'sgo-ui'
const states = [
  ['success', CircleCheck, '已完成'],
  ['warning', TriangleAlert, '待检查'],
  ['danger', CircleX, '失败'],
  ['info', Info, '提示'],
] as const
</script>
<template>
  <span v-for="[type, icon, title] in states" :key="type" class="state">
    <SgoIcon :icon="icon" :status="type" />{{ title }}</span
  >
</template>
<style scoped>
.state {
  display: inline-flex;
  gap: 0.4em;
  align-items: center;
}
</style>
```
## icon/Toolbar
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Star } from '@lucide/vue'
import { SgoIcon, SgoButton, SgoTooltip } from 'sgo-ui'
const saved = ref(false)
</script>
<template>
  <SgoTooltip :content="saved ? '取消收藏' : '收藏'">
    <SgoButton
      aria-label="收藏"
      :aria-pressed="saved"
      :color="saved ? 'primary' : 'default'" :variant="saved ? 'solid' : 'outlined'"
      @click="saved = !saved"
    >
      <SgoIcon :size="18"><Star :fill="saved ? 'currentColor' : 'none'" /></SgoIcon>
    </SgoButton>
  </SgoTooltip>
  <output>{{ saved ? '已收藏' : '未收藏' }}</output>
</template>
```
