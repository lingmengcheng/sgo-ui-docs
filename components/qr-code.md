# SgoQRCode · 0.1.0-alpha.5
为内容叠加可见水印，访问权限仍由业务系统控制。
## 公开接口
```json
{
  "props": {
    "value": {
      "type": "string",
      "required": true,
      "description": "要编码的 UTF-8 文本，空值不生成图形。"
    },
    "label": {
      "type": "string",
      "required": true,
      "description": "读屏名称，说明扫码用途，避免直接暴露原始内容。"
    },
    "width": {
      "type": "number | undefined",
      "required": false,
      "description": "含静区的正方形边长，单位 px。"
    },
    "size": {
      "type": "number | undefined",
      "required": false,
      "description": "包括静区在内的边长，单位 px，优先于 width。"
    },
    "status": {
      "type": "\"active\" | \"loading\" | \"expired\" | \"scanned\" | undefined",
      "required": false,
      "description": "二维码展示状态，过期后由调用方更换凭证。"
    },
    "bordered": {
      "type": "boolean | undefined",
      "required": false,
      "description": "外框，默认显示。"
    },
    "color": {
      "type": "string | undefined",
      "required": false,
      "description": "前景色，须与背景保持清晰对比。"
    },
    "bgColor": {
      "type": "string | undefined",
      "required": false,
      "description": "背景色，默认白色。"
    },
    "errorLevel": {
      "type": "\"M\" | \"L\" | \"Q\" | \"H\" | undefined",
      "required": false,
      "description": "纠错等级，优先于 level。"
    },
    "icon": {
      "type": "string | undefined",
      "required": false,
      "description": "中心图标地址，建议使用高纠错等级并实测扫码。"
    },
    "iconSize": {
      "type": "number | undefined",
      "required": false,
      "description": "中心图标边长，单位 px，至多为边长的五分之一。"
    },
    "level": {
      "type": "\"M\" | \"L\" | \"Q\" | \"H\" | undefined",
      "required": false,
      "description": "纠错等级，等级越高，同等内容需要的模块越多。"
    }
  },
  "events": [
    "refresh"
  ],
  "slots": [
    "status",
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
    "tag": "div",
    "class": "sgo-qr-code",
    "condition": "matrix || status !== 'active'",
    "conditional": true,
    "children": [
      {
        "tag": "svg",
        "role": "img",
        "bindings": {
          "aria-label": "label"
        },
        "condition": "matrix && status==='active'",
        "conditional": true,
        "children": [
          {
            "tag": "rect"
          },
          {
            "tag": "path"
          }
        ]
      },
      {
        "tag": "div",
        "role": "status",
        "class": "state",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "status",
            "children": [
              {
                "tag": "template",
                "condition": "status==='expired'",
                "conditional": true,
                "children": [
                  {
                    "tag": "button"
                  }
                ]
              },
              {
                "tag": "template",
                "condition": "status==='loading'",
                "conditional": true,
                "children": [
                  {
                    "tag": "Spinner"
                  }
                ]
              },
              {
                "tag": "template",
                "conditional": true
              }
            ]
          }
        ]
      },
      {
        "tag": "img",
        "condition": "icon && status==='active'",
        "conditional": true
      }
    ]
  },
  {
    "tag": "slot",
    "name": "fallback",
    "conditional": true
  }
]
```
## qr-code/Basic
```vue
<script setup lang="ts">
import { SgoQRCode } from 'sgo-ui'
</script>
<template>
  <SgoQRCode value="https://vuejs.org/" label="扫码访问 Vue 官网" />
  <a href="https://vuejs.org/">Vue 官网</a>
</template>
```
## qr-code/Interactive
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoQRCode, SgoInput } from 'sgo-ui'
const value = ref('上海 · 设计展')
</script>
<template>
  <SgoInput v-model="value" clearable aria-label="二维码内容" />
  <SgoQRCode :value="value" label="展览信息" level="Q">
    <template #fallback>{{ value ? '内容过长' : '请输入内容' }}</template>
  </SgoQRCode>
</template>
```
## qr-code/Status
```vue
<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { SgoQRCode, SgoButton } from 'sgo-ui'
const status = ref<'expired'|'active'|'scanned'|'loading'>('expired')
const version = ref(0)
let timer: ReturnType<typeof setTimeout>
function refresh() {
  status.value = 'loading'
  timer = setTimeout(() => {
    version.value++
    status.value = 'active'
  }, 700)
}
onUnmounted(() => clearTimeout(timer))
</script>
<template>
  <SgoQRCode :value="'https://vuejs.org/#'+version" label="扫码查看文档" :size="168"
    error-level="H" :status="status" @refresh="refresh" />
  <SgoButton :disabled="status !== 'active'" @click="status='scanned'">模拟扫码</SgoButton>
  <SgoButton :disabled="status !== 'active' && status !== 'scanned'" @click="status='expired'">模拟过期</SgoButton>
</template>
```
