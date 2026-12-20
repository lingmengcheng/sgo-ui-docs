# SgoDescriptions · 0.1.0-alpha.5
展示一条记录的字段，窄容器内自动改成单列。
## 公开接口
```json
{
  "props": {
    "items": {
      "type": "readonly { label: string; children?: string | number | null | undefined; span?: number | undefined; key?: string | number | undefined; }[]",
      "required": true,
      "description": "名称和值按阅读顺序排列，span 表示跨列数，缺失内容显示占位符。"
    },
    "title": {
      "type": "string | undefined",
      "required": false,
      "description": "分组标题。"
    },
    "column": {
      "type": "number | undefined",
      "required": false,
      "description": "宽容器列数，窄容器自动减为单列。"
    },
    "bordered": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示单元格分隔线和标题底色。"
    },
    "layout": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "值位于名称右侧或下方。"
    },
    "colon": {
      "type": "boolean | undefined",
      "required": false,
      "description": "横排名称后显示冒号。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制字段间距，默认跟随全局尺寸。"
    }
  },
  "events": [],
  "slots": [
    "title",
    "extra",
    "label",
    "content"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "section",
    "class": "sgo-descriptions",
    "children": [
      {
        "tag": "header",
        "condition": "title||$slots.title||$slots.extra",
        "conditional": true,
        "children": [
          {
            "tag": "strong",
            "children": [
              {
                "tag": "slot",
                "name": "title"
              }
            ]
          },
          {
            "tag": "slot",
            "name": "extra"
          }
        ]
      },
      {
        "tag": "dl",
        "children": [
          {
            "tag": "div",
            "children": [
              {
                "tag": "dt",
                "children": [
                  {
                    "tag": "slot",
                    "name": "label"
                  },
                  {
                    "tag": "template",
                    "condition": "colon&&!bordered&&layout==='horizontal'",
                    "conditional": true
                  }
                ]
              },
              {
                "tag": "dd",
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
## descriptions/Basic
```vue
<script setup lang="ts">
import { SgoDescriptions } from 'sgo-ui'
</script>
<template>
  <SgoDescriptions title="项目详情" :items="[{label:'项目',children:'春季上新'},{label:'团队',children:'设计组'},{label:'待办',children:0}]" />
</template>
```
## descriptions/Detail
```vue
<script setup lang="ts">
import { SgoDescriptions } from 'sgo-ui'
</script>
<template>
  <SgoDescriptions bordered layout="vertical" :column="2" :items="[{label:'订单',children:'SG-1024'},{label:'物流单号',children:null},{label:'收货地址',children:'上海市徐汇区漕溪北路',span:2}]" />
</template>
```
