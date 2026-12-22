# SgoBreadcrumb · 0.1.0-alpha.5
展示当前位置，最后一项标记为当前页。
## 公开接口
```json
{
  "props": {
    "items": {
      "type": "readonly { title: string; href?: string | undefined; target?: string | undefined; key?: string | number | undefined; }[]",
      "required": true,
      "description": "从根到当前页面的路径。最后一项为当前页，不生成链接。"
    },
    "separator": {
      "type": "string | undefined",
      "required": false,
      "description": "路径之间的分隔文本，对读屏隐藏。"
    },
    "maxItems": {
      "type": "number | undefined",
      "required": false,
      "description": "收起时保留的路径项数量，至少两项，默认全部展示。"
    },
    "toggleLabels": {
      "type": "readonly [string, string] | undefined",
      "required": false,
      "description": "展开和收起的无障碍名称，可传入应用翻译。"
    },
    "expanded": {
      "type": "boolean | undefined",
      "required": false,
      "description": "长路径是否完整显示，支持 v-model:expanded。"
    }
  },
  "events": [
    "navigate",
    "update:expanded"
  ],
  "slots": [
    "item",
    "separator",
    "toggle"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "nav",
    "class": "sgo-breadcrumb",
    "children": [
      {
        "tag": "ol",
        "children": [
          {
            "tag": "template",
            "children": [
              {
                "tag": "li",
                "condition": "index === 1 && clipped",
                "conditional": true,
                "children": [
                  {
                    "tag": "span",
                    "aria-hidden": "true",
                    "children": [
                      {
                        "tag": "slot",
                        "name": "separator"
                      }
                    ]
                  },
                  {
                    "tag": "button",
                    "bindings": {
                      "aria-expanded": "expanded",
                      "aria-label": "(toggleLabels ?? locale.breadcrumb ?? zhCN.breadcrumb!)[expanded ? 1 : 0]"
                    },
                    "children": [
                      {
                        "tag": "slot",
                        "name": "toggle"
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "li",
                "condition": "!index || expanded || !clipped || index > items.length - limit",
                "conditional": true,
                "children": [
                  {
                    "tag": "span",
                    "aria-hidden": "true",
                    "condition": "index",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "separator"
                      }
                    ]
                  },
                  {
                    "tag": "a",
                    "condition": "item.href && index < items.length - 1",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "item"
                      }
                    ]
                  },
                  {
                    "tag": "span",
                    "bindings": {
                      "aria-current": "index === items.length - 1 ? 'page' : undefined"
                    },
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "item"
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
## breadcrumb/Basic
```vue
<script setup lang="ts">
import { SgoBreadcrumb } from 'sgo-ui'
</script>
<template>
  <SgoBreadcrumb aria-label="当前路径" :items="[{title:'组件总览',href:'#/overview'},{title:'导航组件'},{title:'面包屑'}]" />
</template>
```
## breadcrumb/Detail
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoBreadcrumb } from 'sgo-ui'
const path = ref([
  { title: '设计空间', href: '#workspace' },
  { title: '品牌资产', href: '#brand' },
  { title: '春季画册', href: '#spring' },
  { title: '封面定稿' },
])
const depth = ref(path.value.length)
function navigate(_: unknown, index: number, event: MouseEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  depth.value = index + 1
}
</script>
<template>
  <section>
    <SgoBreadcrumb aria-label="项目位置" :items="path.slice(0, depth)" @navigate="navigate">
      <template #separator>›</template>
      <template #item="{ item, current }"
        ><strong v-if="current">{{ item.title }}</strong
        ><template v-else>{{ item.title }}</template></template
      >
    </SgoBreadcrumb>
    <button v-if="depth < path.length" @click="depth = path.length">返回封面定稿</button>
  </section>
</template>
<style scoped>
button {
  font: inherit;
  color: var(--sgo-color-primary-text);
  border: none;
  cursor: pointer;
  background: transparent;
  padding: 0;
  margin-top: 1rem;
}
</style>
```
## breadcrumb/Overflow
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoBreadcrumb } from 'sgo-ui'
const expanded = ref(false)
const items = ['工作空间', '内容中心', '产品摄影', '春夏系列', '外景', '日落原片'].map((title) => ({ title }))
</script>
<template>
  <SgoBreadcrumb
    v-model:expanded="expanded"
    aria-label="文件夹层级"
    :items="items"
    :max-items="3"
    :toggle-labels="['展开隐藏的 ' + (items.length - 3) + ' 层', '收起中间路径']"
    separator="›"
  >
    <template #toggle="{ count, expanded: open }">{{ open ? '收起' : count + ' 层' }}</template>
  </SgoBreadcrumb>
</template>
```
