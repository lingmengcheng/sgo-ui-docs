# SgoUpload · 0.1.0-alpha.5
管理文件选择、上传与取消。
## 公开接口
```json
{
  "props": {
    "defaultFileList": {
      "type": "UploadFile[] | undefined",
      "required": false,
      "description": "未绑定模型时的初始值，仅初始化时读取。后续变更请使用 v-model。"
    },
    "action": {
      "type": "string | undefined",
      "required": false,
      "description": "默认上传地址。未配置地址或自定义请求时仅选择文件。"
    },
    "concurrency": {
      "type": "number | undefined",
      "required": false,
      "description": "同时发送的文件数上限。默认自动上传不限，手动提交串行。"
    },
    "name": {
      "type": "string | undefined",
      "required": false,
      "description": "文件在表单数据中的字段名。"
    },
    "headers": {
      "type": "Record<string, string> | undefined",
      "required": false,
      "description": "额外请求头。"
    },
    "data": {
      "type": "Record<string, string> | undefined",
      "required": false,
      "description": "随文件提交的字符串字段。"
    },
    "withCredentials": {
      "type": "boolean | undefined",
      "required": false,
      "description": "跨域请求是否携带凭据。"
    },
    "request": {
      "type": "((options: UploadRequest) => Promise<unknown>) | undefined",
      "required": false,
      "description": "自定义上传，成功时返回响应，失败时抛出错误。"
    },
    "beforeUpload": {
      "type": "((file: File) => boolean | Promise<boolean>) | undefined",
      "required": false,
      "description": "加入队列前的异步校验，返回假值拒绝。"
    },
    "accept": {
      "type": "string | undefined",
      "required": false,
      "description": "可接受的扩展名或媒体类型，逗号分隔。"
    },
    "maxSize": {
      "type": "number | undefined",
      "required": false,
      "description": "单个文件字节上限。"
    },
    "limit": {
      "type": "number | undefined",
      "required": false,
      "description": "总文件数量上限。"
    },
    "multiple": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许一次选择多个文件。"
    },
    "directory": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用浏览器目录选择器，按文件逐个校验和上传。"
    },
    "method": {
      "type": "\"POST\" | \"PUT\" | \"PATCH\" | undefined",
      "required": false,
      "description": "内置表单请求的方法，默认 POST。"
    },
    "drag": {
      "type": "boolean | undefined",
      "required": false,
      "description": "启用拖放区域。"
    },
    "autoUpload": {
      "type": "boolean | undefined",
      "required": false,
      "description": "选择后立即上传，默认开启。"
    },
    "showList": {
      "type": "boolean | undefined",
      "required": false,
      "description": "展示文件列表。"
    },
    "listType": {
      "type": "\"text\" | \"picture\" | undefined",
      "required": false,
      "description": "上传列表外观。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁用所有文件操作，默认继承表单。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "继承全局控件尺寸。"
    },
    "modelValue": {
      "type": "UploadFile[] | undefined",
      "required": false,
      "description": "受控文件列表，包含待上传与已上传文件。"
    }
  },
  "events": [
    "error",
    "progress",
    "reject",
    "remove",
    "success",
    "update:modelValue"
  ],
  "slots": [
    "trigger",
    "actions",
    "tip",
    "file"
  ],
  "members": [
    "abort",
    "choose",
    "clear",
    "submit"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-upload",
    "children": [
      {
        "tag": "input",
        "bindings": {
          "disabled": "control.disabled"
        }
      },
      {
        "tag": "div",
        "class": "actions",
        "children": [
          {
            "tag": "SgoButton",
            "bindings": {
              "disabled": "control.disabled",
              "aria-describedby": "field?.description.value"
            },
            "condition": "!drag",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "trigger",
                "children": [
                  {
                    "tag": "Upload"
                  }
                ]
              }
            ]
          },
          {
            "tag": "button",
            "class": "choose",
            "bindings": {
              "aria-describedby": "field?.description.value",
              "disabled": "control.disabled"
            },
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "trigger",
                "children": [
                  {
                    "tag": "Upload"
                  }
                ]
              }
            ]
          },
          {
            "tag": "slot",
            "name": "actions"
          }
        ]
      },
      {
        "tag": "div",
        "class": "tip",
        "condition": "$slots.tip",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "tip"
          }
        ]
      },
      {
        "tag": "div",
        "role": "alert",
        "condition": "notice",
        "conditional": true
      },
      {
        "tag": "ul",
        "condition": "showList && files.length",
        "conditional": true,
        "children": [
          {
            "tag": "li",
            "children": [
              {
                "tag": "slot",
                "name": "file",
                "children": [
                  {
                    "tag": "SgoImage",
                    "condition": "listType === 'picture' && picture(file)",
                    "conditional": true
                  },
                  {
                    "tag": "FileText",
                    "conditional": true
                  },
                  {
                    "tag": "div",
                    "class": "meta",
                    "children": [
                      {
                        "tag": "SgoTooltip",
                        "class": "name"
                      },
                      {
                        "tag": "SgoProgress",
                        "bindings": {
                          "aria-label": "file.name"
                        },
                        "condition": "file.status === 'uploading'",
                        "conditional": true
                      }
                    ]
                  },
                  {
                    "tag": "span",
                    "class": "status",
                    "role": "status"
                  },
                  {
                    "tag": "SgoTooltip",
                    "class": "sgo-action-tip",
                    "condition": "file.status === 'uploading'",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "button",
                        "bindings": {
                          "aria-label": "words.cancel + ' ' + file.name",
                          "disabled": "control.disabled"
                        },
                        "children": [
                          {
                            "tag": "X"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "tag": "SgoTooltip",
                    "class": "sgo-action-tip",
                    "condition": "file.raw && ['error', 'canceled'].includes(file.status)",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "button",
                        "bindings": {
                          "aria-label": "words.retry + ' ' + file.name",
                          "disabled": "control.disabled"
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
                    "class": "sgo-action-tip",
                    "children": [
                      {
                        "tag": "button",
                        "bindings": {
                          "aria-label": "words.remove + ' ' + file.name",
                          "disabled": "control.disabled"
                        },
                        "children": [
                          {
                            "tag": "Trash2"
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
      }
    ]
  }
]
```
## upload/Basic
```vue
<script setup lang="ts">
import { SgoUpload } from 'sgo-ui'
</script>
<template>
  <SgoUpload multiple :auto-upload="false"><template #tip>文件仅保留在本地</template></SgoUpload>
</template>
```
## upload/Chunks
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoUpload, useChunkUpload } from 'sgo-ui'

const message = ref('等待选择文件')
const parts = new Map<string, Set<number>>()
const finished = new Set<string>()
const { request } = useChunkUpload({
  chunkSize: 256 * 1024,
  concurrency: 1,
  async check({ fingerprint: key }) {
    if (finished.has(key)) {
      message.value = '内容已存在，秒传完成'
      return { complete: true, response: key }
    }
    const saved = parts.get(key) ?? new Set<number>()
    parts.set(key, saved)
    message.value = '已恢复 ' + saved.size + ' 片'
    return { complete: false, uploaded: [...saved] }
  },
  async send({ signal, fingerprint, count }, index) {
    await new Promise(resolve => setTimeout(resolve, 600))
    signal.throwIfAborted()
    const saved = parts.get(fingerprint)!
    saved.add(index)
    message.value = '已确认 ' + saved.size + ' / ' + count
  },
  async complete({ fingerprint }) {
    finished.add(fingerprint)
    parts.delete(fingerprint)
    message.value = '合并完成'
    return fingerprint
  },
})
</script>
<template>
  <SgoUpload :request="request" :concurrency="1" />
  <output aria-live="polite">{{ message }}</output>
</template>
```
## upload/Directory
```vue
<script setup lang="ts">
import { SgoUpload } from 'sgo-ui'
</script>
<template>
  <SgoUpload directory method="PUT" :auto-upload="false" :limit="20">
    <template #tip>最多选取 20 个文件，仅在本地预览。</template>
  </SgoUpload>
</template>
```
## upload/Drag
```vue
<script setup lang="ts">
import { SgoUpload } from 'sgo-ui'
</script>
<template>
  <SgoUpload
    drag
    multiple
    list-type="picture"
    accept="image/jpeg,image/png"
    :max-size="2 * 1024 * 1024"
    :limit="3"
  >
    <template #tip>最多 3 张 JPG 或 PNG，每张不超过 2 MB</template>
  </SgoUpload>
</template>
```
## upload/Existing
```vue
<script setup lang="ts">
import { SgoUpload, type UploadFile } from 'sgo-ui'
import { ref } from 'vue'
const files = ref<UploadFile[]>([{ id: '1', name: '群山.jpg', url: './landscape-1.jpg', status: 'success' }])
</script>
<template><SgoUpload v-model="files" list-type="picture" disabled /></template>
```
## upload/Manual
```vue
<script setup lang="ts">
import { SgoUpload, SgoButton, type UploadRequest, type UploadFile } from 'sgo-ui'
import { ref } from 'vue'
const upload = ref<InstanceType<typeof SgoUpload>>()
const files = ref<UploadFile[]>([])
async function request({ file, signal, progress }: UploadRequest) {
  for (let step = 1; step <= 20; step++) {
    await new Promise((resolve) => setTimeout(resolve, 100))
    signal.throwIfAborted()
    progress(step * 5)
  }
  return file.name
}
</script>
<template>
  <SgoUpload v-model="files" ref="upload" :auto-upload="false" multiple :request="request">
    <template #actions>
      <SgoButton
        color="primary" variant="solid"
        :disabled="!files.some((f) => f.status === 'ready')"
        @click="upload?.submit()"
      >
        开始上传
      </SgoButton>
      <SgoButton :disabled="!files.length" @click="upload?.clear()">清空</SgoButton>
    </template>
  </SgoUpload>
</template>
```
## upload/Retry
```vue
<script setup lang="ts">
import { SgoUpload, type UploadRequest } from 'sgo-ui'
const tried = new WeakSet<File>()
async function request({ file, signal, progress }: UploadRequest) {
  for (let step = 1; step <= 20; step++) {
    await new Promise((resolve) => setTimeout(resolve, 100))
    signal.throwIfAborted()
    progress(step * 5)
  }
  if (!tried.has(file)) {
    tried.add(file)
    throw new Error('模拟首次失败')
  }
  return file.name
}
</script>
<template>
  <SgoUpload :request="request"><template #trigger>选择附件</template></SgoUpload>
</template>
```
