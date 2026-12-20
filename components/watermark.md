# SgoWatermark · 0.1.0-alpha.5
为内容叠加可见水印，访问权限仍由业务系统控制。
## 公开接口
```json
{
  "props": {
    "content": {
      "type": "string | readonly string[] | undefined",
      "required": false,
      "description": "主体内容，普通字符串按文本展示。"
    },
    "image": {
      "type": "string | undefined",
      "required": false,
      "description": "图片地址，加载失败时使用回退内容。"
    },
    "rotate": {
      "type": "number | undefined",
      "required": false,
      "description": "顺时针旋转角度，单位为度。"
    },
    "opacity": {
      "type": "number | undefined",
      "required": false,
      "description": "水印透明度，0 为透明，1 为不透明。"
    },
    "color": {
      "type": "string | undefined",
      "required": false,
      "description": "自定义 CSS 颜色，优先于语义色。"
    },
    "gap": {
      "type": "readonly [SgoCssLength, SgoCssLength] | undefined",
      "required": false,
      "description": "水平和垂直方向的水印间距。"
    },
    "offset": {
      "type": "readonly [SgoCssLength, SgoCssLength] | undefined",
      "required": false,
      "description": "第一块水印的水平和垂直偏移。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "height": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "高度。数字按 px 处理，也可指定 CSS 长度。"
    },
    "fontSize": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "水印文字大小。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "zIndex": {
      "type": "number | undefined",
      "required": false,
      "description": "控制当前层叠上下文中的显示顺序。"
    }
  },
  "events": [
    "error"
  ],
  "slots": [
    "default"
  ],
  "members": [
    "refresh"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-watermark",
    "children": [
      {
        "tag": "slot"
      },
      {
        "tag": "div",
        "aria-hidden": "true",
        "class": "layer",
        "children": [
          {
            "tag": "div",
            "class": "cell",
            "children": [
              {
                "tag": "img",
                "condition": "image",
                "conditional": true
              },
              {
                "tag": "span",
                "conditional": true
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## watermark/WaterAdjust
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoWatermark, SgoSlider } from 'sgo-ui'
const angle = ref(-25)
</script>

<template>
  <div class="stack">
    <SgoSlider v-model="angle" aria-label="旋转角度" :min="-60" :max="60" />
    <SgoWatermark
      content="审核中"
      color="var(--sgo-color-primary)"
      :opacity="0.35"
      :rotate="angle"
      :offset="[12, 16]"
    >
      <div class="sheet">当前角度 {{ angle }}°</div>
    </SgoWatermark>
  </div>
</template>

<style scoped>
.sheet {
  padding: 1rem;
  min-height: 12rem;
  box-sizing: border-box;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  line-height: 1.8;
}
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
</style>
```
## watermark/WaterBasic
```vue
<script setup lang="ts">
import { SgoWatermark } from 'sgo-ui'
</script>

<template>
  <SgoWatermark content="内部资料">
    <div class="sheet">季度规划 · 讨论稿</div>
  </SgoWatermark>
</template>

<style scoped>
.sheet {
  padding: 1rem;
  min-height: 12rem;
  box-sizing: border-box;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  line-height: 1.8;
}
</style>
```
## watermark/WaterImage
```vue
<script setup lang="ts">
import { SgoWatermark } from 'sgo-ui'
const image =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 32"><text x="4" y="23" font-size="20" fill="#8292ab">SGO UI</text></svg>',
  )
</script>

<template>
  <SgoWatermark :image="image" width="5rem" height="2rem" :opacity="0.25">
    <div class="sheet">品牌素材预览</div>
  </SgoWatermark>
</template>

<style scoped>
.sheet {
  padding: 1rem;
  min-height: 12rem;
  box-sizing: border-box;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  line-height: 1.8;
}
</style>
```
## watermark/WaterLines
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoWatermark, SgoButton } from 'sgo-ui'
const owner = ref('设计组')
</script>

<template>
  <SgoWatermark :content="[owner, '2026 · 内部预览']" :gap="[24, 20]" :rotate="-15">
    <div class="sheet">
      <SgoButton @click="owner = owner === '设计组' ? '研发组' : '设计组'">切换团队</SgoButton>
    </div>
  </SgoWatermark>
</template>

<style scoped>
.sheet {
  padding: 1rem;
  min-height: 12rem;
  box-sizing: border-box;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  line-height: 1.8;
}
</style>
```
