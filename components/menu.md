# SgoMenu · 0.1.0-alpha.5
在模块之间切换。方向键跳过禁用项，Esc 返回父级。
## 公开接口
```json
{
  "props": {
    "items": {
      "type": "readonly Item[]",
      "required": true,
      "description": "模块树，所有层级的 key 必须唯一。叶节点可提供原生链接。"
    },
    "mode": {
      "type": "\"horizontal\" | \"vertical\" | \"inline\" | undefined",
      "required": false,
      "description": "横向主导航或内嵌层级导航。"
    },
    "inlineCollapsed": {
      "type": "boolean | undefined",
      "required": false,
      "description": "内嵌菜单折叠成图标栏，展开的分支改用浮层。"
    },
    "inlineIndent": {
      "type": "number | undefined",
      "required": false,
      "description": "内嵌子项每级增加的缩进，单位像素。"
    },
    "triggerSubMenuAction": {
      "type": "\"hover\" | \"click\" | undefined",
      "required": false,
      "description": "弹出子菜单由鼠标悬停或点击触发，键盘均可操作。"
    },
    "subMenuOpenDelay": {
      "type": "number | undefined",
      "required": false,
      "description": "悬停打开子菜单的延迟，单位秒。"
    },
    "subMenuCloseDelay": {
      "type": "number | undefined",
      "required": false,
      "description": "指针离开后关闭子菜单的延迟，单位秒。"
    },
    "multiple": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许同时选中多个叶节点。"
    },
    "selectable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否记录叶节点的选中状态。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁用整组操作，未指定时继承全局配置。"
    },
    "selectedKeys": {
      "type": "Key[] | undefined",
      "required": false,
      "description": "已选叶节点键，单选时数组最多包含一项。"
    },
    "openKeys": {
      "type": "Key[] | undefined",
      "required": false,
      "description": "展开的分支键，收起父节点时保留子分支记录。"
    }
  },
  "events": [
    "deselect",
    "open-change",
    "select",
    "update:openKeys",
    "update:selectedKeys"
  ],
  "slots": [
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
    "class": "sgo-menu",
    "children": [
      {
        "tag": "div",
        "children": [
          {
            "tag": "component",
            "class": "entry",
            "bindings": {
              "disabled": "row.disabled||undefined",
              "aria-disabled": "row.disabled||undefined",
              "aria-expanded": "row.item.children?.length?open.includes(row.item.key):undefined",
              "aria-current": "!multiple&&selected.includes(row.item.key)?'page':undefined",
              "aria-pressed": "multiple&&!row.item.children?.length&&!row.item.href?selected.includes(row.item.key):undefined",
              "aria-label": "collapsed&&!row.depth?row.item.label:undefined"
            },
            "is": "row.item.href&&!row.item.children?.length?'a':'button'",
            "children": [
              {
                "tag": "SgoTooltip",
                "bindings": {
                  "disabled": "!!row.item.children?.length"
                },
                "condition": "collapsed&&!row.depth",
                "conditional": true,
                "children": [
                  {
                    "tag": "component",
                    "aria-hidden": "true",
                    "condition": "row.item.icon",
                    "is": "row.item.icon",
                    "conditional": true
                  },
                  {
                    "tag": "template",
                    "conditional": true
                  }
                ]
              },
              {
                "tag": "template",
                "conditional": true,
                "children": [
                  {
                    "tag": "component",
                    "aria-hidden": "true",
                    "condition": "row.item.icon",
                    "is": "row.item.icon",
                    "conditional": true
                  },
                  {
                    "tag": "span",
                    "class": "caption",
                    "children": [
                      {
                        "tag": "slot",
                        "name": "item"
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "ChevronDown",
                "class": "caret",
                "aria-hidden": "true",
                "condition": "row.item.children?.length&&(!collapsed||row.depth)",
                "conditional": true
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## menu/Basic
```vue
<script setup lang="ts">
import { SgoMenu } from 'sgo-ui'
</script>
<template>
  <SgoMenu mode="horizontal" aria-label="项目导航" :items="[{key:'home',label:'概览',href:'#/overview'},{key:'guide',label:'使用指南',href:'#/button'},{key:'admin',label:'管理',disabled:true}]" />
</template>
```
## menu/Collapsed
```vue
<script setup lang="ts">
import {ref} from 'vue'
import {Users,House} from '@lucide/vue'
import {SgoMenu,SgoSwitch} from 'sgo-ui'
const collapsed=ref(false)
const selected=ref<(string|number)[]>(['首页'])
const items=[{key:'首页',label:'首页',icon:House},{key:'团队',label:'团队',icon:Users,children:[{key:'设计',label:'设计组'},{key:'开发',label:'开发组'}]}]
</script>
<template>
  <div class="example">
    <SgoSwitch v-model="collapsed">折叠导航</SgoSwitch>
    <SgoMenu v-model:selected-keys="selected" aria-label="工作区" mode="inline" :items="items" :inline-indent="20"
      :inline-collapsed="collapsed" trigger-sub-menu-action="click" />
    <output>当前模块 {{selected[0]}}</output>
  </div>
</template>
<style scoped>
.example{display:grid;gap:16px;width:min(100%,240px)}
</style>
```
## menu/Detail
```vue
<script setup lang="ts">
import { SgoMenu } from 'sgo-ui'
import { ref } from 'vue'
const selected=ref<(string|number)[]>(['成员'])
const open=ref<(string|number)[]>(['team'])
</script>
<template>
  <SgoMenu mode="inline" aria-label="团队管理" v-model:selected-keys="selected" v-model:open-keys="open" :items="[{key:'team',label:'团队',children:[{key:'成员',label:'成员'},{key:'权限',label:'权限'}]},{key:'日志',label:'日志'}]" />
  <output>当前模块 {{ selected[0] }}</output>
</template>
```
## menu/Popup
```vue
<script setup lang="ts">
import {ref} from 'vue'
import {SgoMenu} from 'sgo-ui'
const selected=ref<(string|number)[]>(['项目'])
const items=[{key:'项目',label:'项目'},{key:'设置',label:'设置',children:[
  {key:'成员',label:'成员'},{key:'权限',label:'权限',children:[{key:'角色',label:'角色'},{key:'审计',label:'审计'}]}]}]
</script>
<template>
  <SgoMenu v-model:selected-keys="selected" mode="horizontal" aria-label="项目管理" :items="items" :sub-menu-close-delay="0.2" />
  <output>当前模块 {{ selected[0] }}</output>
</template>
```
