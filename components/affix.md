# SgoAffix · 0.1.0-alpha.5
在滚动时固定工具栏，回到原位置后恢复文档流。
## 公开接口
```json
{
  "props": {
    "offset": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "相对基准位置的偏移量。"
    },
    "offsetTop": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "距滚动区域顶部的偏移，数字按像素处理，两端同时指定时顶部优先。"
    },
    "offsetBottom": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "距滚动区域底部的偏移，指定后无需设置 position。"
    },
    "position": {
      "type": "\"top\" | \"bottom\" | undefined",
      "required": false,
      "description": "设置组件所在的边缘位置。"
    },
    "zIndex": {
      "type": "number | undefined",
      "required": false,
      "description": "控制当前层叠上下文中的显示顺序。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "暂停固定，保留正常文档布局。"
    }
  },
  "events": [
    "change"
  ],
  "slots": [
    "default"
  ],
  "members": [
    "fixed",
    "update"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-affix",
    "children": [
      {
        "tag": "slot"
      }
    ]
  }
]
```
## affix/PinBasic
```vue
<script setup lang="ts">

import {SgoAffix} from 'sgo-ui'
const titles=['交互原型','品牌指南','组件清单','验收记录']

</script>
<template>
<div class="frame">

<div class="box sgo-scroll-area" tabindex="0" aria-label="文件列表">
<div class="line">团队空间 / 设计交付</div>
<SgoAffix >
<div class="pin"><strong>十二月</strong><span>16 个文件</span></div>
</SgoAffix>
<div v-for="i in 16" :key="i" class="line">
<span>{{titles[(i-1)%4]}}</span>
<time>12 月 {{17-i}} 日</time>
</div>

</div>
</div>
</template>
<style scoped>
.frame{width:100%;display:grid;gap:.75rem;min-width:0}
.box{height:14rem;overflow:auto;overscroll-behavior:contain;background:var(--sgo-color-bg-container);border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);font:400 var(--sgo-navigation-font-size-md)/1.5 var(--sgo-font-family)}
.line,.pin{display:flex;align-items:center;justify-content:space-between;gap:.5rem;min-height:2.6rem;padding-inline:1rem}
.line:not(:last-child){border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 40%, transparent)}
.pin{font-size:var(--sgo-navigation-font-size-md);background:var(--sgo-color-bg-page);border-bottom:1px solid var(--sgo-color-border)}
time,.pin span{font-size:var(--sgo-caption-font-size);color:var(--sgo-color-text-secondary);white-space:nowrap}
strong{font-weight:500}

@media(max-width:480px){.line,.pin{padding-inline:.6rem}}
</style>
```
## affix/PinBottom
```vue
<script setup lang="ts">
import {ref} from 'vue'
import {SgoAffix, SgoButton, SgoCheckbox, SgoSwitch} from 'sgo-ui'
const titles=['交互原型','品牌指南','组件清单','验收记录']
const selected=ref<number[]>([1,3])
const disabled=ref(false)
</script>
<template>
<div class="frame">
<SgoSwitch v-model="disabled" size="small">关闭吸附</SgoSwitch>
<div class="box sgo-scroll-area" tabindex="0" aria-label="文件列表">

<div v-for="i in 16" :key="i" class="line">
<SgoCheckbox size="small" :model-value="selected.includes(i)" @change="checked=> selected=checked?[...selected,i]:selected.filter(n=>n!==i)">{{titles[(i-1)%4]}} · {{17-i}}</SgoCheckbox>
<time>12 月 {{17-i}} 日</time>
</div>
<SgoAffix :offset-bottom="0" :disabled="disabled">
<div class="pin"><span>已选 {{selected.length}} 项</span><SgoButton variant="text" size="small" :disabled="!selected.length" @click="selected=[]">取消选择</SgoButton></div>
</SgoAffix>
</div>
</div>
</template>
<style scoped>
.frame{width:100%;display:grid;gap:.75rem;min-width:0}
.box{height:14rem;overflow:auto;overscroll-behavior:contain;background:var(--sgo-color-bg-container);border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);font:400 var(--sgo-navigation-font-size-md)/1.5 var(--sgo-font-family)}
.line,.pin{display:flex;align-items:center;justify-content:space-between;gap:.5rem;min-height:2.6rem;padding-inline:1rem}
.line:not(:last-child){border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 40%, transparent)}
.pin{font-size:var(--sgo-navigation-font-size-md);background:var(--sgo-color-bg-container);border-top:1px solid var(--sgo-color-border)}
time,.pin span{font-size:var(--sgo-caption-font-size);color:var(--sgo-color-text-secondary);white-space:nowrap}
strong{font-weight:500}

@media(max-width:480px){.line,.pin{padding-inline:.6rem}}
</style>
```
## affix/PinOffset
```vue
<script setup lang="ts">
import {ref} from 'vue'
import {SgoAffix, SgoCheckbox} from 'sgo-ui'
const titles=['交互原型','品牌指南','组件清单','验收记录']
const recent=ref(false)
</script>
<template>
<div class="frame">

<div class="box sgo-scroll-area" tabindex="0" aria-label="文件列表">
<div class="line">团队空间 / 设计交付</div>
<SgoAffix v-slot="{fixed}" :offset-top="12">
<div class="pin"><SgoCheckbox v-model="recent" size="small">仅看最近一周</SgoCheckbox><span>{{ fixed?'已固定':'全部文件' }}</span></div>
</SgoAffix>
<div v-for="i in (recent?7:16)" :key="i" class="line">
<span>{{titles[(i-1)%4]}}</span>
<time>12 月 {{17-i}} 日</time>
</div>

</div>
</div>
</template>
<style scoped>
.frame{width:100%;display:grid;gap:.75rem;min-width:0}
.box{height:14rem;overflow:auto;overscroll-behavior:contain;background:var(--sgo-color-bg-container);border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);font:400 var(--sgo-navigation-font-size-md)/1.5 var(--sgo-font-family)}
.line,.pin{display:flex;align-items:center;justify-content:space-between;gap:.5rem;min-height:2.6rem;padding-inline:1rem}
.line:not(:last-child){border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 40%, transparent)}
.pin{font-size:var(--sgo-navigation-font-size-md);background:var(--sgo-color-bg-page);border-bottom:1px solid var(--sgo-color-border)}
time,.pin span{font-size:var(--sgo-caption-font-size);color:var(--sgo-color-text-secondary);white-space:nowrap}
strong{font-weight:500}
.pin::before{content:"";position:absolute;inset:-12px 0 100%;background:var(--sgo-color-bg-container)}
@media(max-width:480px){.line,.pin{padding-inline:.6rem}}
</style>
```
