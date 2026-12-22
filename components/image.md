# SgoImage · 0.1.0-alpha.5
展示图片及其加载、失败状态。
## 公开接口
```json
{
  "props": {
    "src": {
      "type": "string",
      "required": true,
      "description": "图片资源地址。"
    },
    "alt": {
      "type": "string | undefined",
      "required": false,
      "description": "图片内容说明，装饰图片可留空。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度，数字按像素处理。"
    },
    "height": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "高度，数字按像素处理。"
    },
    "radius": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "图片圆角，支持百分比。"
    },
    "fit": {
      "type": "\"contain\" | \"cover\" | \"fill\" | \"none\" | \"scale-down\" | undefined",
      "required": false,
      "description": "内容在容器中的缩放方式。"
    },
    "position": {
      "type": "string | undefined",
      "required": false,
      "description": "图片裁剪位置。"
    },
    "lazy": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用浏览器延迟加载。"
    },
    "fallback": {
      "type": "string | undefined",
      "required": false,
      "description": "加载失败时尝试一次的备用图片。"
    },
    "preview": {
      "type": "boolean | undefined",
      "required": false,
      "description": "点击打开原图预览。"
    },
    "previewList": {
      "type": "readonly string[] | undefined",
      "required": false,
      "description": "预览图集，提供后自动开启预览。"
    },
    "initialIndex": {
      "type": "number | undefined",
      "required": false,
      "description": "打开时的图集下标，从零开始。"
    }
  },
  "events": [
    "close",
    "error",
    "load",
    "open",
    "switch"
  ],
  "slots": [
    "error",
    "placeholder"
  ],
  "members": [
    "close",
    "open",
    "retry"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "span",
    "class": "sgo-image",
    "children": [
      {
        "tag": "img",
        "condition": "source && status !== 'error'",
        "conditional": true
      },
      {
        "tag": "span",
        "class": "state",
        "condition": "status === 'loading'",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "placeholder",
            "children": [
              {
                "tag": "SgoLoading"
              }
            ]
          }
        ]
      },
      {
        "tag": "span",
        "class": "state",
        "role": "status",
        "condition": "status === 'error'",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "error",
            "children": [
              {
                "tag": "ImageOff"
              }
            ]
          }
        ]
      },
      {
        "tag": "button",
        "class": "open",
        "bindings": {
          "aria-label": "words.preview + ' ' + alt"
        },
        "condition": "enabled",
        "conditional": true
      },
      {
        "tag": "SgoImagePreview",
        "condition": "enabled",
        "conditional": true
      }
    ]
  }
]
```
## image/Basic
```vue
<script setup lang="ts">
import { SgoImage } from 'sgo-ui'
</script>
<template><SgoImage :src="'./landscape-0.jpg'" alt="日落时的群山" width="18rem" height="11rem" /></template>
```
## image/Error
```vue
<script setup lang="ts">
import { SgoImage, SgoButton } from 'sgo-ui'
import { ref } from 'vue'
const src = ref('data:image/png;base64,AA==')
</script>
<template>
  <SgoImage
    src="data:image/png;base64,AA=="
    :fallback="'./landscape-2.jpg'"
    width="14rem"
    height="9rem"
    alt="备用图片"
  />
  <SgoImage :src="src" width="14rem" height="9rem" alt="日落">
    <template #error><SgoButton @click="src = './landscape-0.jpg'">加载可用图片</SgoButton></template>
  </SgoImage>
</template>
```
## image/Fit
```vue
<script setup lang="ts">
import { SgoImage } from 'sgo-ui'
const fits = ['cover', 'contain', 'fill'] as const
</script>
<template>
  <div v-for="fit in fits" :key="fit">
    <SgoImage :src="'./landscape-1.jpg'" alt="远山" :fit="fit" :width="128" :height="128" />
    <div>{{ fit }}</div>
  </div>
</template>
```
## image/Gallery
```vue
<script setup lang="ts">
import { SgoImage } from 'sgo-ui'
const images = ['./landscape-0.jpg', './landscape-1.jpg', './landscape-2.jpg']
</script>
<template>
  <SgoImage
    v-for="(src, i) in images"
    :key="src"
    :src="src"
    :alt="'山景 ' + (i + 1)"
    :preview-list="images"
    :initial-index="i"
    width="9rem"
    height="6rem"
  />
</template>
```
## image/Lazy
```vue
<script setup lang="ts">
import { SgoImage } from 'sgo-ui'
</script>
<template>
  <div class="sgo-scroll-area" tabindex="0" style="height: 12rem; overflow: auto; display: grid; gap: 0.5rem">
    <SgoImage
      v-for="i in 3"
      :key="i"
      :src="'./landscape-' + (i - 1) + '.jpg'"
      alt="群山"
      lazy
      width="20rem"
      height="12rem"
    >
      <template #placeholder>正在载入山景</template>
    </SgoImage>
  </div>
</template>
```
