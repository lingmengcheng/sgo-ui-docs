# SgoBreadcrumb · 0.1.0-alpha.5
展示当前位置，最后一项标记为当前页。
## 公开接口
```json
{
  "props": {
    "items": {
      "type": "readonly { title: string; href?: string | undefined; key?: string | number | undefined; }[]",
      "required": true,
      "description": "从根到当前页面的路径。最后一项为当前页，不生成链接。"
    },
    "separator": {
      "type": "string | undefined",
      "required": false,
      "description": "路径之间的分隔文本，对读屏隐藏。"
    }
  },
  "events": [],
  "slots": [
    "separator",
    "item"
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
            "tag": "li",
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
                "condition": "item.href && index<items.length-1",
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
                  "aria-current": "index===items.length-1?'page':undefined"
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
import { SgoBreadcrumb } from 'sgo-ui'
</script>
<template>
  <SgoBreadcrumb aria-label="文档位置" separator="›" :items="[{title:'首页',href:'#/overview'},{title:'组件文档',href:'#/button'},{title:'使用说明'}]" />
</template>
```
