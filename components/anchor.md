# SgoAnchor · 0.1.0-alpha.5
按章节定位长页面，链接目标需有稳定且唯一的 id。
## 公开接口
```json
{
  "props": {
    "links": {
      "type": "readonly AnchorLink[]",
      "required": true,
      "description": "章节列表，可通过 children 嵌套子章节。"
    },
    "target": {
      "type": "ScrollTarget | undefined",
      "required": false,
      "description": "章节所在的滚动容器，支持元素或选择器，省略时使用窗口。"
    },
    "offset": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "相对基准位置的偏移量。"
    },
    "smooth": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用平滑滚动过渡。"
    },
    "horizontal": {
      "type": "boolean | undefined",
      "required": false,
      "description": "切换为横向布局。"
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
    "updateHash": {
      "type": "boolean | undefined",
      "required": false,
      "description": "定位后同步地址栏中的章节标识。"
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
    "active",
    "refresh",
    "scrollTo"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "nav",
    "class": "sgo-anchor sgo-scroll-area",
    "bindings": {
      "aria-label": "label || locale.anchor || zhCN.anchor"
    },
    "children": [
      {
        "tag": "span",
        "aria-hidden": "true"
      },
      {
        "tag": "a",
        "bindings": {
          "aria-current": "active === link.href ? 'location' : undefined"
        },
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
## anchor/Anchor1
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoAnchor } from 'sgo-ui'
const region = ref<HTMLElement>()
const links = [
  { href: '#part1-0', title: '概览' },
  { href: '#part1-1', title: '安装' },
  { href: '#part1-2', title: '使用' },
]
</script>

<template>
  <div class="stack">
    <SgoAnchor :links="links" :target="region"></SgoAnchor>
    <div ref="region" class="box sgo-scroll-area" tabindex="0">
      <section v-for="(name, i) in ['概览', '安装', '使用']" :id="'part1-' + i" :key="name">
        <strong>{{ name }}</strong>
        <p>{{ ['集中查看团队的项目和成员，了解当前工作进度。','安装依赖后，引入组件和主题样式。','创建第一个项目，邀请成员加入协作。'][i] }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.stack{
 display:grid;
 grid-template-columns:clamp(4.8rem,20%,9rem) minmax(0,1fr);
 align-items:start;
 padding:1rem;
 width:100%;
 gap:1rem;
 box-sizing:border-box;
 border:1px solid var(--sgo-color-border);
 background:var(--sgo-color-bg-container);
 border-radius:var(--sgo-border-radius);
}
.box{height:12rem;overflow:auto;overscroll-behavior:contain;font:400 var(--sgo-navigation-font-size-md)/1.7 var(--sgo-font-family)}
section{box-sizing:border-box;min-height:65%;padding:.25rem .5rem .75rem 0;border:0}
section:last-child{min-height:100%}
strong{font-size:var(--sgo-font-size-md);font-weight:500;color:var(--sgo-color-text)}
p{margin:.5rem 0;color:var(--sgo-color-text-secondary)}

@media(max-width:480px){.stack{padding:.65rem;gap:.5rem}}
</style>
```
## anchor/Anchor2
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoAnchor } from 'sgo-ui'
const region = ref<HTMLElement>()
const links = [
  { href: '#part2-0', title: '概览' },
  { href: '#part2-1', title: '安装' },
  { href: '#part2-2', title: '使用' },
]
</script>

<template>
  <div class="stack">
    <SgoAnchor :links="links" :target="region" horizontal :smooth="false"></SgoAnchor>
    <div ref="region" class="box sgo-scroll-area" tabindex="0">
      <section v-for="(name, i) in ['概览', '安装', '使用']" :id="'part2-' + i" :key="name">
        <strong>{{ name }}</strong>
        <p>{{ ['集中查看团队的项目和成员，了解当前工作进度。','安装依赖后，引入组件和主题样式。','创建第一个项目，邀请成员加入协作。'][i] }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.stack{
 display:grid;
 grid-template-columns:minmax(0,1fr);
 align-items:start;
 padding:1rem;
 width:100%;
 gap:1rem;
 box-sizing:border-box;
 border:1px solid var(--sgo-color-border);
 background:var(--sgo-color-bg-container);
 border-radius:var(--sgo-border-radius);
}
.box{height:12rem;overflow:auto;overscroll-behavior:contain;font:400 var(--sgo-navigation-font-size-md)/1.7 var(--sgo-font-family)}
section{box-sizing:border-box;min-height:65%;padding:.25rem .5rem .75rem 0;border:0}
section:last-child{min-height:100%}
strong{font-size:var(--sgo-font-size-md);font-weight:500;color:var(--sgo-color-text)}
p{margin:.5rem 0;color:var(--sgo-color-text-secondary)}

@media(max-width:480px){.stack{padding:.65rem;gap:.5rem}}
</style>
```
## anchor/Anchor3
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoAnchor } from 'sgo-ui'
const region = ref<HTMLElement>()
const links = [
  {
    href: '#part3-0',
    title: '概览',
    children: [
      { href: '#part3-1', title: '安装' },
      { href: '#part3-2', title: '使用' },
    ],
  },
]
</script>

<template>
  <div class="stack">
    <SgoAnchor :links="links" :target="region"
      ><template #default="{ link, active }"
        ><span class="dot" :class="{active}" />{{ link.title }}</template
      ></SgoAnchor
    >
    <div ref="region" class="box sgo-scroll-area" tabindex="0">
      <section v-for="(name, i) in ['概览', '安装', '使用']" :id="'part3-' + i" :key="name">
        <strong>{{ name }}</strong>
        <p>{{ ['集中查看团队的项目和成员，了解当前工作进度。','安装依赖后，引入组件和主题样式。','创建第一个项目，邀请成员加入协作。'][i] }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.stack{
 display:grid;
 grid-template-columns:clamp(4.8rem,20%,9rem) minmax(0,1fr);
 align-items:start;
 padding:1rem;
 width:100%;
 gap:1rem;
 box-sizing:border-box;
 border:1px solid var(--sgo-color-border);
 background:var(--sgo-color-bg-container);
 border-radius:var(--sgo-border-radius);
}
.box{height:12rem;overflow:auto;overscroll-behavior:contain;font:400 var(--sgo-navigation-font-size-md)/1.7 var(--sgo-font-family)}
section{box-sizing:border-box;min-height:65%;padding:.25rem .5rem .75rem 0;border:0}
section:last-child{min-height:100%}
strong{font-size:var(--sgo-font-size-md);font-weight:500;color:var(--sgo-color-text)}
p{margin:.5rem 0;color:var(--sgo-color-text-secondary)}
.dot{width:5px;height:5px;border-radius:50%;background:var(--sgo-color-border);margin-right:.45em}.active{background:currentColor}
@media(max-width:480px){.stack{padding:.65rem;gap:.5rem}}
</style>
```
