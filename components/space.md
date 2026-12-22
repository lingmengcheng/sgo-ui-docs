# SgoSpace · 0.1.0-alpha.5
设置同一行或列中元素的间距、对齐和换行。
## 公开接口
```json
{
  "props": {
    "size": {
      "type": "SpaceGap | readonly [SpaceGap, SpaceGap] | undefined",
      "required": false,
      "description": "子项间距，数字按像素处理。数组依次指定水平、垂直间距。"
    },
    "vertical": {
      "type": "boolean | undefined",
      "required": false,
      "description": "纵向排列，开启时优先于 orientation。"
    },
    "separator": {
      "type": "string | undefined",
      "required": false,
      "description": "相邻可见项之间的装饰文字，可由 separator 插槽覆盖。"
    },
    "orientation": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "主轴方向，默认横向排列。"
    },
    "align": {
      "type": "\"start\" | \"end\" | \"center\" | \"stretch\" | \"baseline\" | undefined",
      "required": false,
      "description": "交叉轴对齐方式，横排默认居中，纵排默认拉伸。"
    },
    "wrap": {
      "type": "boolean | undefined",
      "required": false,
      "description": "宽度不足时允许横向内容折行。"
    },
    "block": {
      "type": "boolean | undefined",
      "required": false,
      "description": "占满可用行宽。"
    }
  },
  "events": [],
  "slots": [],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-space",
    "children": [
      {
        "tag": "SpacedItems"
      }
    ]
  }
]
```
## space/Basic
```vue
<script setup lang="ts">
import { SgoSpace, SgoButton } from 'sgo-ui'
</script>
<template>
  <SgoSpace wrap>
    <SgoButton type="primary">新建项目</SgoButton>
    <SgoButton>导入项目</SgoButton>
    <SgoButton type="text">查看归档</SgoButton>
  </SgoSpace>
</template>
```
## space/Compact
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSpace, SgoSpaceCompact, SgoInput, SgoButton } from 'sgo-ui'
const query=ref('')
const projects=['品牌升级','新品发布','品牌手册']
const results=ref(projects)
function search(){ results.value=projects.filter(name=>name.includes(query.value.trim())) }
</script>
<template>
  <SgoSpace orientation="vertical" block>
    <SgoSpaceCompact block aria-label="搜索项目">
      <SgoInput v-model="query" aria-label="项目名称" placeholder="输入品牌试试" @keydown.enter="search" />
      <SgoButton type="primary" @click="search">搜索</SgoButton>
    </SgoSpaceCompact>
    <output>{{ results.join('、') || '没有匹配项目' }}</output>
  </SgoSpace>
</template>
```
## space/Details
```vue
<script setup lang="ts">
import { SgoSpace } from 'sgo-ui'
</script>
<template>
  <SgoSpace separator="·">
    <span v-for="item in ['上海', '全职', '设计部']" :key="item">{{ item }}</span>
  </SgoSpace>
</template>
```
## space/Vertical
```vue
<script setup lang="ts">
import { SgoSpace } from 'sgo-ui'
</script>

<template>
  <SgoSpace orientation="vertical">
    <strong>品牌设计评审</strong>
    <span>周三 14:00 – 15:30</span>
    <span>三楼 · 海棠会议室</span>
  </SgoSpace>
</template>
```
