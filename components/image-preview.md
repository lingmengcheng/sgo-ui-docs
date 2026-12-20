# SgoImagePreview · 0.1.0-alpha.5
查看原图与切换图集。
## 公开接口
```json
{
  "props": {
    "images": {
      "type": "readonly string[]",
      "required": true,
      "description": "预览地址列表，空列表不打开弹窗。"
    },
    "alt": {
      "type": "string | undefined",
      "required": false,
      "description": "图片替代文字。"
    },
    "loop": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否首尾循环切换。"
    },
    "modelValue": {
      "type": "boolean | undefined",
      "required": false,
      "description": "控制预览开关。"
    },
    "index": {
      "type": "number | undefined",
      "required": false,
      "description": "当前图片下标，从零开始。"
    }
  },
  "events": [
    "close",
    "open",
    "switch",
    "update:index",
    "update:modelValue"
  ],
  "slots": [
    "caption"
  ],
  "members": [
    "close",
    "open",
    "reset"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "dialog",
    "class": "sgo-image-preview",
    "bindings": {
      "aria-label": "words.preview"
    },
    "children": [
      {
        "tag": "div",
        "class": "topbar",
        "children": [
          {
            "tag": "span",
            "class": "counter",
            "aria-live": "polite",
            "condition": "images.length > 1",
            "conditional": true
          },
          {
            "tag": "div",
            "class": "caption",
            "children": [
              {
                "tag": "slot",
                "name": "caption"
              }
            ]
          },
          {
            "tag": "div",
            "class": "floating",
            "children": [
              {
                "tag": "SgoTooltip",
                "children": [
                  {
                    "tag": "SgoButton",
                    "bindings": {
                      "aria-label": "locale.close ?? zhCN.close!",
                      "disabled": "false"
                    },
                    "children": [
                      {
                        "tag": "X"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "tag": "div",
        "class": "stage sgo-scroll-area",
        "children": [
          {
            "tag": "span",
            "condition": "broken",
            "conditional": true
          },
          {
            "tag": "img",
            "condition": "opened",
            "conditional": true
          }
        ]
      },
      {
        "tag": "div",
        "class": "navigation",
        "condition": "images.length > 1",
        "conditional": true,
        "children": [
          {
            "tag": "div",
            "class": "floating",
            "children": [
              {
                "tag": "SgoTooltip",
                "children": [
                  {
                    "tag": "SgoButton",
                    "bindings": {
                      "aria-label": "words.prev",
                      "disabled": "!loop && current === 0"
                    },
                    "children": [
                      {
                        "tag": "ChevronLeft"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "tag": "div",
            "class": "floating",
            "children": [
              {
                "tag": "SgoTooltip",
                "children": [
                  {
                    "tag": "SgoButton",
                    "bindings": {
                      "aria-label": "words.next",
                      "disabled": "!loop && current === images.length - 1"
                    },
                    "children": [
                      {
                        "tag": "ChevronRight"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "tag": "div",
        "class": "tools",
        "children": [
          {
            "tag": "SgoTooltip",
            "children": [
              {
                "tag": "SgoButton",
                "bindings": {
                  "aria-label": "words.zoomOut",
                  "disabled": "broken || zoom <= 0.5"
                },
                "children": [
                  {
                    "tag": "ZoomOut"
                  }
                ]
              }
            ]
          },
          {
            "tag": "output"
          },
          {
            "tag": "SgoTooltip",
            "children": [
              {
                "tag": "SgoButton",
                "bindings": {
                  "aria-label": "words.zoomIn",
                  "disabled": "broken || zoom >= 4"
                },
                "children": [
                  {
                    "tag": "ZoomIn"
                  }
                ]
              }
            ]
          },
          {
            "tag": "span",
            "class": "divider",
            "aria-hidden": "true"
          },
          {
            "tag": "SgoTooltip",
            "children": [
              {
                "tag": "SgoButton",
                "bindings": {
                  "aria-label": "words.rotate",
                  "disabled": "broken"
                },
                "children": [
                  {
                    "tag": "RotateCw"
                  }
                ]
              }
            ]
          },
          {
            "tag": "SgoTooltip",
            "children": [
              {
                "tag": "SgoButton",
                "bindings": {
                  "aria-label": "words.restore",
                  "disabled": "broken || (zoom === 1 && rotation % 360 === 0)"
                },
                "children": [
                  {
                    "tag": "Maximize"
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## image-preview/Basic
```vue
<script setup lang="ts">
import { SgoButton, SgoImagePreview } from 'sgo-ui'
import { ref } from 'vue'
const visible = ref(false)
</script>
<template>
  <SgoButton @click="visible = true">预览原图</SgoButton>
  <SgoImagePreview v-model="visible" :images="['./landscape-0.jpg']" alt="日落时的群山" />
</template>
```
## image-preview/Gallery
```vue
<script setup lang="ts">
import { SgoButton, SgoImagePreview } from 'sgo-ui'
import { ref } from 'vue'
const visible = ref(false),
  index = ref(1)
const images = ['./landscape-0.jpg', './landscape-1.jpg', './landscape-2.jpg']
const names = ['日落', '远山', '暮色']
</script>
<template>
  <SgoButton @click="visible = true">打开图集</SgoButton>
  <output>当前图片 · {{ names[index] }}</output>
  <SgoImagePreview v-model="visible" v-model:index="index" :images="images" :alt="names[index]" :loop="false">
    <template #caption>{{ names[index] }}</template>
  </SgoImagePreview>
</template>
```
