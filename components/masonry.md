# SgoMasonry · 0.1.0-alpha.5
为内容叠加可见水印，访问权限仍由业务系统控制。
## 公开接口
```json
{
  "props": {
    "items": {
      "type": "readonly (string | number)[]",
      "required": true,
      "description": "按阅读顺序排列的唯一键，插槽通过键读取业务内容。"
    },
    "minColumnWidth": {
      "type": "number | undefined",
      "required": false,
      "description": "期望的最小列宽，单位 px，窄容器退为单列。"
    },
    "gap": {
      "type": "number | undefined",
      "required": false,
      "description": "水平与垂直间距，单位 px。"
    }
  },
  "events": [],
  "slots": [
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
    "class": "sgo-masonry",
    "role": "list",
    "children": [
      {
        "tag": "div",
        "role": "listitem",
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
## masonry/Basic
```vue
<script setup lang="ts">
import { SgoMasonry } from 'sgo-ui'
</script>
<template>
  <SgoMasonry :items="['本周计划', '会议纪要', '待审批', '项目进度', '团队日历', '已归档']" :min-column-width="152" :gap="12">
    <template #default="{ item, index }">
      <div class="note" :style="{ minHeight: [108, 72, 128, 84, 96, 64][index] + 'px' }">{{ item }}</div>
    </template>
  </SgoMasonry>
</template>
<style scoped>
.note { padding: 12px; background: var(--sgo-color-primary-bg); color: var(--sgo-color-primary-text); border-radius: var(--sgo-border-radius); }
</style>
```
## masonry/Interactive
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoMasonry, SgoButton } from 'sgo-ui'
const count = ref(4)
</script>
<template>
  <SgoButton @click="count = count === 4 ? 7 : 4">{{ count === 4 ? '添加三项' : '移除三项' }}</SgoButton>
  <SgoMasonry :items="Array.from({ length: count }, (_, i) => i + 1)" :min-column-width="140">
    <template #default="{ item }">
      <div :style="{ padding: '12px', background: 'var(--sgo-color-primary-bg)', minHeight: (Number(item) % 3 + 1) * 36 + 'px' }">项目 {{ item }}</div>
    </template>
  </SgoMasonry>
</template>
```
