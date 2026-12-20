# SgoImageCropper · 0.1.0-alpha.5
在浏览器内裁剪和导出图片。
## 公开接口
```json
{
  "props": {
    "src": {
      "type": "string | Blob",
      "required": true,
      "description": "图片地址或本地文件，远程图片需要允许跨域读取。"
    },
    "aspectRatio": {
      "type": "number | undefined",
      "required": false,
      "description": "选区宽高比，默认自由裁剪。"
    },
    "round": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用圆形选区并输出透明背景的正方形图片。"
    },
    "height": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "工作区高度，数字按像素处理。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "工具栏尺寸，继承全局。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "暂停交互和导出。"
    },
    "toolbar": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示内置工具栏。"
    },
    "wheel": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否响应滚轮缩放。"
    },
    "outputWidth": {
      "type": "number | undefined",
      "required": false,
      "description": "输出宽度，单位为像素，高度按选区比例计算。"
    },
    "mimeType": {
      "type": "\"image/png\" | \"image/jpeg\" | \"image/webp\" | undefined",
      "required": false,
      "description": "编码类型，圆形固定输出透明背景的图片。"
    },
    "quality": {
      "type": "number | undefined",
      "required": false,
      "description": "有损编码质量，从零到一。"
    }
  },
  "events": [
    "change",
    "crop",
    "error",
    "ready"
  ],
  "slots": [
    "toolbar"
  ],
  "members": [
    "crop",
    "flip",
    "redo",
    "reset",
    "rotate",
    "undo",
    "zoom"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-image-cropper",
    "children": [
      {
        "tag": "div",
        "class": "area",
        "role": "group",
        "bindings": {
          "aria-label": "t.region",
          "tabindex": "enabled ? 0 : -1"
        },
        "children": [
          {
            "tag": "img"
          },
          {
            "tag": "div",
            "class": "state",
            "role": "alert",
            "condition": "failed || !src",
            "conditional": true
          },
          {
            "tag": "div",
            "class": "state",
            "condition": "!ready",
            "conditional": true,
            "children": [
              {
                "tag": "SgoLoading"
              }
            ]
          }
        ]
      },
      {
        "tag": "div",
        "class": "tools",
        "condition": "toolbar",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "toolbar",
            "children": [
              {
                "tag": "div",
                "class": "actions",
                "children": [
                  {
                    "tag": "div",
                    "class": "cluster",
                    "children": [
                      {
                        "tag": "SgoTooltip",
                        "children": [
                          {
                            "tag": "SgoButton",
                            "bindings": {
                              "aria-pressed": "'pressed' in a ? a.pressed : undefined",
                              "aria-label": "a.label",
                              "disabled": "!enabled || (mode==='crop'&&index!==0) || ('disabled' in a && a.disabled)"
                            },
                            "children": [
                              {
                                "tag": "component",
                                "aria-hidden": "true",
                                "is": "a.icon"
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
                "tag": "SgoButton",
                "bindings": {
                  "disabled": "!enabled||mode==='crop'"
                },
                "children": [
                  {
                    "tag": "Crop",
                    "aria-hidden": "true"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "tag": "div",
        "role": "alert",
        "condition": "exportFailed",
        "conditional": true
      }
    ]
  }
]
```
## image-cropper/Basic
```vue
<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { SgoImageCropper } from 'sgo-ui'

const result = ref('')
function clear() {
  if (result.value) URL.revokeObjectURL(result.value)
  result.value = ''
}
function preview(blob: Blob) {
  clear()
  result.value = URL.createObjectURL(blob)
}
onBeforeUnmount(clear)
</script>
<template>
  <div class="editor">
    <SgoImageCropper :src="'./landscape-0.jpg'" @crop="preview" />
    <a v-if="result" :href="result" download="crop.png">
      <img :src="result" alt="裁剪结果" />
      下载裁剪结果
    </a>
  </div>
</template>
<style scoped>
.editor {
  display: grid;
  justify-items: start;
  gap: 0.85rem;
  width: min(100%, 40rem);
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
}
a {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--sgo-color-primary);
  font-size: var(--sgo-font-size-md);
}
img {
  max-width: 10rem;
  max-height: 6rem;
}
</style>
```
## image-cropper/Avatar
```vue
<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { SgoButton, SgoImageCropper } from 'sgo-ui'

const result = ref('')
function clear() {
  if (result.value) URL.revokeObjectURL(result.value)
  result.value = ''
}
function preview(blob: Blob) {
  clear()
  result.value = URL.createObjectURL(blob)
}
onBeforeUnmount(clear)
</script>
<template>
  <div class="editor">
    <SgoImageCropper :src="'./landscape-2.jpg'" round :output-width="256" @crop="preview">
      <template #toolbar="{ crop, reset, enabled }">
        <SgoButton :disabled="!enabled" @click="reset">还原</SgoButton>
        <SgoButton color="primary" variant="solid" :disabled="!enabled" @click="crop">生成头像</SgoButton>
      </template>
    </SgoImageCropper>
    <a v-if="result" :href="result" download="crop.png">
      <img :src="result" alt="裁剪结果" />
      下载裁剪结果
    </a>
  </div>
</template>
<style scoped>
.editor {
  display: grid;
  justify-items: start;
  gap: 0.85rem;
  width: min(100%, 40rem);
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
}
a {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--sgo-color-primary);
  font-size: var(--sgo-font-size-md);
}
img {
  max-width: 10rem;
  max-height: 6rem;
}
</style>
```
## image-cropper/Cover
```vue
<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { SgoImageCropper, SgoSegmented } from 'sgo-ui'
const ratio = ref(16 / 9)
const result = ref('')
function clear() {
  if (result.value) URL.revokeObjectURL(result.value)
  result.value = ''
}
function preview(blob: Blob) {
  clear()
  result.value = URL.createObjectURL(blob)
}
onBeforeUnmount(clear)
</script>
<template>
  <div class="editor">
    <SgoSegmented
      v-model="ratio"
      :options="[
        { label: '16:9', value: 16 / 9 },
        { label: '4:3', value: 4 / 3 },
        { label: '1:1', value: 1 },
      ]"
      @change="clear"
    />
    <SgoImageCropper
      :src="'./landscape-1.jpg'"
      :aspect-ratio="ratio"
      mime-type="image/jpeg"
      :output-width="640"
      @crop="preview"
    />
    <a v-if="result" :href="result" download="crop.jpg">
      <img :src="result" alt="裁剪结果" />
      下载裁剪结果
    </a>
  </div>
</template>
<style scoped>
.editor {
  display: grid;
  justify-items: start;
  gap: 0.85rem;
  width: min(100%, 40rem);
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
}
a {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--sgo-color-primary);
  font-size: var(--sgo-font-size-md);
}
img {
  max-width: 10rem;
  max-height: 6rem;
}
</style>
```
## image-cropper/Local
```vue
<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { SgoImageCropper, SgoButton } from 'sgo-ui'
const input = ref<HTMLInputElement>()
const file = ref<File>()
function choose() {
  file.value = input.value?.files?.[0]
  if (input.value) input.value.value = ''
  clear()
}
const result = ref('')
function clear() {
  if (result.value) URL.revokeObjectURL(result.value)
  result.value = ''
}
function preview(blob: Blob) {
  clear()
  result.value = URL.createObjectURL(blob)
}
onBeforeUnmount(clear)
</script>
<template>
  <div class="editor">
    <input hidden ref="input" type="file" accept="image/jpeg,image/png,image/webp" @change="choose" />
    <SgoButton @click="input?.click()">{{ file ? '重新选择' : '选择本地图片' }}</SgoButton>
    <SgoImageCropper v-if="file" :src="file" @crop="preview" />
    <a v-if="result" :href="result" download="crop.png">
      <img :src="result" alt="裁剪结果" />
      下载裁剪结果
    </a>
  </div>
</template>
<style scoped>
.editor {
  display: grid;
  justify-items: start;
  gap: 0.85rem;
  width: min(100%, 40rem);
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
}
a {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--sgo-color-primary);
  font-size: var(--sgo-font-size-md);
}
img {
  max-width: 10rem;
  max-height: 6rem;
}
</style>
```
