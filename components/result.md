# SgoResult · 0.1.0-alpha.5
展示完整任务的处理结果，局部异常用 Alert。
## 公开接口
```json
{
  "props": {
    "type": {
      "type": "\"info\" | \"warning\" | \"success\" | \"error\" | undefined",
      "required": false,
      "description": "展示状态，错误使用危险色。"
    },
    "title": {
      "type": "string",
      "required": true,
      "description": "简要说明当前情况及下一步。"
    }
  },
  "events": [],
  "slots": [
    "actions",
    "default"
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
    "class": "sgo-result",
    "children": [
      {
        "tag": "StatusIcon"
      },
      {
        "tag": "strong"
      },
      {
        "tag": "div",
        "condition": "$slots.default",
        "conditional": true,
        "children": [
          {
            "tag": "slot"
          }
        ]
      },
      {
        "tag": "div",
        "class": "actions",
        "condition": "$slots.actions",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "actions"
          }
        ]
      }
    ]
  }
]
```
## result/Basic
```vue
<script setup lang="ts">
import { SgoResult } from 'sgo-ui'
</script>
<template><SgoResult type="success" title="导入完成">已写入 28 条记录。</SgoResult></template>
```
## result/Retry
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoResult, SgoButton } from 'sgo-ui'
const done=ref(false)
</script>
<template>
  <SgoResult :type="done?'success':'error'" :title="done?'上传完成':'上传中断'">
    {{ done?'附件已保存。':'网络连接中断，文件还未保存。' }}
    <template #actions><SgoButton @click="done=!done">{{ done?'重新演示':'重新上传' }}</SgoButton></template>
  </SgoResult>
</template>
```
## result/States
```vue
<script setup lang="ts">
import { computed, ref } from 'vue'
import { SgoResult, SgoSegmented } from 'sgo-ui'

const states = [
  { label: '成功', type: 'success', title: '导入完成', detail: '已添加 28 位成员。' },
  { label: '信息', type: 'info', title: '导入已排队', detail: '可在任务中心查看进度。' },
  { label: '警告', type: 'warning', title: '部分导入成功', detail: '已添加 26 位成员，跳过 2 个重复邮箱。' },
  { label: '错误', type: 'error', title: '导入失败', detail: '缺少邮箱列，请按模板修改后重新上传。' }
] as const
const options = states.map(item => item.label)
const selected = ref('警告')
const result = computed(() => states.find(item => item.label === selected.value)!)
</script>

<template>
  <SgoSegmented v-model="selected" :options="options" aria-label="导入状态" />
  <SgoResult :type="result.type" :title="result.title" aria-live="polite">
    {{ result.detail }}
  </SgoResult>
</template>
```
