# SgoBackTop · 0.1.0-alpha.5
返回当前滚动容器顶部，嵌套滚动时指定实际容器。
## 公开接口
```json
{
  "props": {
    "target": {
      "type": "ScrollTarget | undefined",
      "required": false,
      "description": "监听的滚动容器，支持元素或选择器，省略时监听窗口。"
    },
    "visibilityHeight": {
      "type": "number | undefined",
      "required": false,
      "description": "滚动距离达到阈值时显示返回入口，单位 px。"
    },
    "right": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "距右侧的偏移，数字按 px 处理。"
    },
    "bottom": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "距底部的偏移，数字按 px 处理。"
    },
    "smooth": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用平滑滚动过渡。"
    },
    "duration": {
      "type": "number | undefined",
      "required": false,
      "description": "自定义滚动用时，单位毫秒。零代表立即返回，默认使用浏览器平滑滚动。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "label": {
      "type": "string | undefined",
      "required": false,
      "description": "供用户识别当前控件的名称。"
    },
    "position": {
      "type": "\"fixed\" | \"absolute\" | undefined",
      "required": false,
      "description": "fixed 相对视口定位，absolute 相对定位容器布局。"
    }
  },
  "events": [
    "change",
    "click"
  ],
  "slots": [
    "default"
  ],
  "members": [
    "scrollToTop",
    "visible"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "button",
    "class": "sgo-back-top",
    "bindings": {
      "aria-label": "label || locale.backTop || zhCN.backTop"
    },
    "condition": "visible",
    "conditional": true,
    "children": [
      {
        "tag": "slot",
        "children": [
          {
            "tag": "ArrowUp",
            "aria-hidden": "true"
          }
        ]
      }
    ]
  }
]
```
## back-top/BackBasic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoBackTop } from 'sgo-ui'
const region = ref<HTMLElement>()
</script>

<template>
  <div class="frame">
    <div ref="region" class="box sgo-scroll-area" tabindex="0">
      <div v-for="i in 16" :key="i" class="line"><time>12 月 {{ 17-i }} 日</time><span>{{ ['发布新版本','更新帮助中心','归档已完成项目','同步成员信息'][(i-1)%4] }}</span></div>
    </div>
    <SgoBackTop :duration="450" :target="region" position="absolute" :visibility-height="100" :right="16" :bottom="16" />
  </div>
</template>

<style scoped>
.frame{position:relative;width:100%}
.box{
 height:13rem;
 overflow:auto;
 overscroll-behavior:contain;
 background:var(--sgo-color-bg-container);
 border:1px solid var(--sgo-color-border);
 border-radius:var(--sgo-border-radius);
 padding-inline:1rem;
}
.line{
 display:flex;
 align-items:center;
 gap:1rem;
 min-height:2.6rem;
 font:400 var(--sgo-navigation-font-size-md)/1.5 var(--sgo-font-family);
 color:var(--sgo-color-text);
 border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 48%,transparent);
}
time{min-width:5em;font-size:var(--sgo-caption-font-size);color:var(--sgo-color-text-secondary);font-variant-numeric:tabular-nums}
@media(max-width:460px){.box{padding-inline:.6rem}.line{gap:.5rem}}
</style>
```
## back-top/BackCustom
```vue
<script setup lang="ts">
import { ChevronUp } from '@lucide/vue'
import { ref } from 'vue'
import { SgoBackTop } from 'sgo-ui'
const region = ref<HTMLElement>()
</script>

<template>
  <div class="frame">
    <div ref="region" class="box sgo-scroll-area" tabindex="0">
      <div v-for="i in 16" :key="i" class="line"><time>12 月 {{ 17-i }} 日</time><span>{{ ['发布新版本','更新帮助中心','归档已完成项目','同步成员信息'][(i-1)%4] }}</span></div>
    </div>
    <SgoBackTop
      :target="region"
      position="absolute"
      :visibility-height="0"
      :smooth="false"
      right="1rem"
      bottom="1rem"
      >
      <span class="caption"><ChevronUp :size="14" aria-hidden="true"/>顶部</span>
    </SgoBackTop>
  </div>
</template>

<style scoped>
.caption{display:grid;justify-items:center;line-height:1;font-size:.75rem}
.caption svg{margin-block:-2px -1px}
.frame .sgo-back-top{padding:0;aspect-ratio:1;border-radius:50%}
.frame{position:relative;width:100%}
.box{
 height:13rem;
 overflow:auto;
 overscroll-behavior:contain;
 background:var(--sgo-color-bg-container);
 border:1px solid var(--sgo-color-border);
 border-radius:var(--sgo-border-radius);
 padding-inline:1rem;
}
.line{
 display:flex;
 align-items:center;
 gap:1rem;
 min-height:2.6rem;
 font:400 var(--sgo-navigation-font-size-md)/1.5 var(--sgo-font-family);
 color:var(--sgo-color-text);
 border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 48%,transparent);
}
time{min-width:5em;font-size:var(--sgo-caption-font-size);color:var(--sgo-color-text-secondary);font-variant-numeric:tabular-nums}
@media(max-width:460px){.box{padding-inline:.6rem}.line{gap:.5rem}}
</style>
```
