# SgoTooltip · 0.1.0-alpha.5
为触发元素补充短说明，图标按钮仍需可访问名称。
## 公开接口
```json
{
  "props": {
    "trigger": {
      "type": "Trigger | Trigger[] | undefined",
      "required": false,
      "description": "触发方式。manual 模式由 v-model:visible 控制。"
    },
    "open": {
      "type": "boolean | undefined",
      "required": false,
      "description": "可见性受控时通过 v-model:open 同步。"
    },
    "defaultOpen": {
      "type": "boolean | undefined",
      "required": false,
      "description": "非受控提示首次挂载时是否展开。"
    },
    "title": {
      "type": "string | number | undefined",
      "required": false,
      "description": "简短提示文字，支持数字零，可由 title 插槽覆盖。"
    },
    "arrow": {
      "type": "boolean | { pointAtCenter?: boolean | undefined; } | undefined",
      "required": false,
      "description": "是否显示箭头。pointAtCenter 使边缘位置的箭头指向触发元素中心。"
    },
    "autoAdjustOverflow": {
      "type": "boolean | undefined",
      "required": false,
      "description": "空间不足时自动翻转方向并避开视口边缘。"
    },
    "color": {
      "type": "string | undefined",
      "required": false,
      "description": "气泡及箭头共用的 CSS 背景色。"
    },
    "mouseEnterDelay": {
      "type": "number | undefined",
      "required": false,
      "description": "悬停进入后等待的秒数。"
    },
    "mouseLeaveDelay": {
      "type": "number | undefined",
      "required": false,
      "description": "悬停离开后等待的秒数。"
    },
    "zIndex": {
      "type": "number | undefined",
      "required": false,
      "description": "浮层层级，原生顶层中的顺序由浏览器管理。"
    },
    "offset": {
      "type": "number | undefined",
      "required": false,
      "description": "相对基准位置的偏移量。"
    },
    "effect": {
      "type": "\"light\" | \"dark\" | undefined",
      "required": false,
      "description": "提示气泡的明暗配色。"
    },
    "content": {
      "type": "string | undefined",
      "required": false,
      "description": "主体内容，普通字符串按文本展示。"
    },
    "placement": {
      "type": "SgoPlacement | undefined",
      "required": false,
      "description": "面板相对于触发位置的展开方向。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止展示提示内容。"
    },
    "overflowOnly": {
      "type": "boolean | undefined",
      "required": false,
      "description": "仅在触发内容被裁剪时显示提示。"
    },
    "showDelay": {
      "type": "number | undefined",
      "required": false,
      "description": "显示提示前等待的毫秒数。"
    },
    "hideDelay": {
      "type": "number | undefined",
      "required": false,
      "description": "隐藏提示前等待的毫秒数。"
    },
    "maxWidth": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "提示内容最大宽度，超过时换行。"
    },
    "visible": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提示层显隐状态，手动模式由调用方更新。"
    }
  },
  "events": [
    "open-change",
    "update:open",
    "update:visible",
    "visible-change"
  ],
  "slots": [
    "default",
    "title",
    "content"
  ],
  "members": [
    "hide",
    "show"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "span",
    "class": "sgo-tooltip",
    "children": [
      {
        "tag": "slot"
      },
      {
        "tag": "span",
        "role": "tooltip",
        "class": "sgo-tooltip__panel",
        "condition": "visible",
        "conditional": true,
        "children": [
          {
            "tag": "span",
            "class": "sgo-tooltip__arrow",
            "aria-hidden": "true",
            "condition": "arrow",
            "conditional": true
          },
          {
            "tag": "span",
            "class": "sgo-tooltip__body",
            "children": [
              {
                "tag": "slot",
                "name": "title",
                "children": [
                  {
                    "tag": "slot",
                    "name": "content"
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
## tooltip/Basic
```vue
<script setup lang="ts">
import { SgoTooltip, SgoButton } from 'sgo-ui'

</script>

<template>
  <SgoTooltip content="仅保存草稿，不发布"><SgoButton>保存草稿</SgoButton></SgoTooltip>
</template>
```
## tooltip/Arrow
```vue
<script setup lang="ts">
import { SgoTooltip, SgoButton } from 'sgo-ui'
</script>
<template>
  <SgoTooltip placement="topLeft" title="默认对齐"><SgoButton>边缘对齐</SgoButton></SgoTooltip>
  <SgoTooltip placement="topLeft" :arrow="{ pointAtCenter:true }" color="#94492b" title="中心对齐">
    <SgoButton>指向按钮中心</SgoButton>
  </SgoTooltip>
  <SgoTooltip :arrow="false" :offset="6" :max-width="180" :auto-adjust-overflow="false">
    <SgoButton>固定方向</SgoButton>
    <template #title>关闭自动调整后，靠近窗口边缘时可能被裁切。</template>
  </SgoTooltip>
</template>
```
## tooltip/Overflow
```vue
<script setup lang="ts">
import { SgoTooltip } from 'sgo-ui'
const names=['短标题','跨区域协作平台年度服务项目补充说明']
</script>

<template>
  <SgoTooltip v-for="name in names" :key="name" tabindex="0" overflow-only :content="name"
    style="max-width:9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{{ name }}</SgoTooltip>
</template>
```
## tooltip/Position
```vue
<script setup lang="ts">
import { SgoTooltip, SgoButton, type SgoPlacement } from 'sgo-ui'
const positions: SgoPlacement[] = [
  'topLeft','top','topRight','leftTop','rightTop','left','right',
  'leftBottom','rightBottom','bottomLeft','bottom','bottomRight'
]
</script>
<template>
  <div class="positions">
    <SgoTooltip v-for="position in positions" :key="position" :placement="position" :title="position">
      <SgoButton block>{{ position }}</SgoButton>
    </SgoTooltip>
  </div>
</template>
<style scoped>
.positions { display:grid; grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:min(100%,26rem);margin:auto;container-type:inline-size }
.positions > :nth-child(5),.positions > :nth-child(7),.positions > :nth-child(9){grid-column:3}
@container (max-width: 340px) {
  .positions :deep(.sgo-button) {padding-inline:0;font-size:11px;white-space:normal;overflow-wrap:anywhere}
}
</style>
```
## tooltip/TipClick
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTooltip, SgoButton } from 'sgo-ui'
const open=ref(false)
</script>

<template>
  <SgoTooltip trigger="click" effect="light" content="每小时同步一次"><SgoButton>同步频率</SgoButton></SgoTooltip>
  <SgoTooltip trigger="manual" v-model:open="open" content="已开启提醒">
    <SgoButton @click="open=!open">切换提醒</SgoButton>
  </SgoTooltip>
</template>
```
## tooltip/Triggers
```vue
<script setup lang="ts">
import { SgoTooltip, SgoButton } from 'sgo-ui'
</script>
<template>
  <SgoTooltip :trigger="['focus','contextMenu']" title="按 Esc 收起">
    <SgoButton>聚焦或右键</SgoButton>
  </SgoTooltip>
  <SgoTooltip :mouse-enter-delay="0.5" :mouse-leave-delay="0.3" title="停留半秒后显示">
    <SgoButton>延迟提示</SgoButton>
  </SgoTooltip>
</template>
```
