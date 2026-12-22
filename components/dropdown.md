# SgoDropdown · 0.1.0-alpha.5
收纳次要操作命令，表单选值使用 SgoSelect。
## 公开接口
```json
{
  "props": {
    "bordered": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否显示触发按钮的边框与底色。"
    },
    "panelBordered": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否显示弹出菜单的边框。"
    },
    "items": {
      "type": "readonly DropdownItem[]",
      "required": true,
      "description": "按展示顺序提供的数据列表。"
    },
    "label": {
      "type": "string | undefined",
      "required": false,
      "description": "供用户识别当前控件的名称。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止操作，省略时继承上层禁用状态。"
    },
    "trigger": {
      "type": "\"hover\" | \"click\" | \"contextMenu\" | (\"hover\" | \"click\" | \"contextMenu\")[] | undefined",
      "required": false,
      "description": "选择点击或悬浮打开菜单。"
    },
    "open": {
      "type": "boolean | undefined",
      "required": false,
      "description": "受控展开状态，配合 v-model:open。"
    },
    "mouseEnterDelay": {
      "type": "number | undefined",
      "required": false,
      "description": "悬停打开菜单前等待的秒数。"
    },
    "mouseLeaveDelay": {
      "type": "number | undefined",
      "required": false,
      "description": "指针离开后等待的秒数。"
    },
    "autoAdjustOverflow": {
      "type": "boolean | undefined",
      "required": false,
      "description": "自动调整方向，避免菜单超出视口。"
    },
    "placement": {
      "type": "SgoPlacement | undefined",
      "required": false,
      "description": "面板相对于触发位置的展开方向。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "hideOnClick": {
      "type": "boolean | undefined",
      "required": false,
      "description": "选中可用菜单项后自动收起菜单。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "visible": {
      "type": "boolean | undefined",
      "required": false,
      "description": "控制菜单的打开状态。"
    }
  },
  "events": [
    "open-change",
    "select",
    "update:open",
    "update:visible",
    "visible-change"
  ],
  "slots": [
    "default",
    "item"
  ],
  "members": [
    "close"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "span",
    "class": "sgo-dropdown",
    "children": [
      {
        "tag": "button",
        "class": "trigger",
        "aria-haspopup": "menu",
        "bindings": {
          "disabled": "control.disabled || !items.length",
          "aria-label": "label || undefined",
          "aria-expanded": "visible",
          "aria-controls": "visible ? id : undefined"
        },
        "children": [
          {
            "tag": "slot"
          },
          {
            "tag": "ChevronDown",
            "aria-hidden": "true"
          }
        ]
      },
      {
        "tag": "span",
        "role": "menu",
        "tabindex": "-1",
        "bindings": {
          "aria-labelledby": "triggerId",
          "aria-label": "label || locale.navigation?.menu || zhCN.navigation!.menu"
        },
        "condition": "visible",
        "conditional": true,
        "children": [
          {
            "tag": "template",
            "children": [
              {
                "tag": "span",
                "class": "group-label",
                "aria-hidden": "true",
                "condition": "item.group && (index === 0 || items[index - 1]?.group !== item.group)",
                "conditional": true
              },
              {
                "tag": "span",
                "role": "separator",
                "condition": "item.divided",
                "conditional": true
              },
              {
                "tag": "button",
                "role": "menuitem",
                "tabindex": "-1",
                "bindings": {
                  "disabled": "item.disabled"
                },
                "children": [
                  {
                    "tag": "component",
                    "class": "item-icon",
                    "aria-hidden": "true",
                    "condition": "item.icon",
                    "is": "item.icon as Component",
                    "conditional": true
                  },
                  {
                    "tag": "slot",
                    "name": "item"
                  },
                  {
                    "tag": "kbd",
                    "class": "shortcut",
                    "condition": "item.shortcut",
                    "conditional": true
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
## dropdown/DropBasic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDropdown } from 'sgo-ui'
const items = [
  { label: '编辑', value: 'edit' },
  { label: '复制', value: 'copy' },
  { label: '删除', value: 'delete', danger: true, divided: true },
]
const action = ref('尚未选择')
</script>

<template>
  <SgoDropdown :items="items" @select="(_, item) => (action = item.label)" />
  <output>{{ action }}</output>
</template>
```
## dropdown/DropCustom
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Archive, Copy, Download, PencilLine, Trash2 } from '@lucide/vue'
import { SgoDropdown } from 'sgo-ui'

const items = [
  { group: '项目', label: '编辑名称', value: 'rename', icon: PencilLine },
  { label: '复制链接', value: 'copy', icon: Copy, shortcut: '⌘C' },
  { group: '导出', label: '下载 CSV', value: 'csv', icon: Download },
  { label: '归档项目', value: 'archive', icon: Archive, divided: true },
  { label: '删除项目', value: 'delete', icon: Trash2, danger: true },
]
const action = ref('选择操作')
</script>

<template>
  <SgoDropdown :items="items" label="更多操作" @select="(_, item) => (action = item.label)">
    更多操作
    <template #item="{ item }">
      <span class="item-copy"><span>{{ item.label }}</span><small v-if="item.value === 'delete'">删除后无法撤销</small></span>
    </template>
  </SgoDropdown>
  <output role="status">{{ action }}</output>
</template>

<style scoped>
.item-copy{display:grid;gap:.12rem}
.item-copy small{color:var(--sgo-color-text-secondary);font-size:.82em}
</style>
```
## dropdown/DropHover
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDropdown } from 'sgo-ui'
const open=ref(false)
const items = [
  { label: '编辑', value: 'edit' },
  { label: '复制', value: 'copy', disabled: true },
  { label: '删除', value: 'delete', danger: true, divided: true },
]
</script>

<template>
  <SgoDropdown :trigger="['hover','click','contextMenu']" v-model:open="open" :mouse-enter-delay="0.2" placement="bottomLeft" :items="items">悬停、点击或右键打开</SgoDropdown>
  <SgoDropdown disabled :items="items">没有权限</SgoDropdown>
</template>
```
## dropdown/Plain
```vue
<script setup lang="ts">
import { SgoDropdown } from 'sgo-ui'
import { ref } from 'vue'
const result = ref('')
const items = [
  { label: '复制', value: 'copy' },
  { label: '归档', value: 'archive' },
]
</script>
<template>
  <SgoDropdown
    label="更多操作"
    :items="items"
    :bordered="false"
    :panel-bordered="false"
    @select="(_, item) => (result = item.label)"
  />
  <output>{{ result }}</output>
</template>
```
