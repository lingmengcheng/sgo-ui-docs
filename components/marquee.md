# SgoMarquee · 0.1.0-alpha.5
按方向和速度自动滚动内容，重要信息应有静态阅读途径。
## 公开接口
```json
{
  "props": {
    "direction": {
      "type": "\"right\" | \"left\" | \"up\" | \"down\" | undefined",
      "required": false,
      "description": "指定内容移动方向，竖向滚动需为视口预留高度。"
    },
    "mode": {
      "type": "\"loop\" | \"alternate\" | undefined",
      "required": false,
      "description": "loop 连续循环，alternate 在两端往返。"
    },
    "speed": {
      "type": "number | undefined",
      "required": false,
      "description": "每秒移动的像素数。"
    },
    "loop": {
      "type": "number | undefined",
      "required": false,
      "description": "播放次数，0 表示持续循环。"
    },
    "delay": {
      "type": "number | undefined",
      "required": false,
      "description": "延迟开始的毫秒数。"
    },
    "gap": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "相邻内容之间的间距，数字按 px 处理。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "height": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "高度。数字按 px 处理，也可指定 CSS 长度。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "onlyOverflow": {
      "type": "boolean | undefined",
      "required": false,
      "description": "仅内容超出视口时播放。"
    },
    "pauseOnHover": {
      "type": "boolean | undefined",
      "required": false,
      "description": "指针移入时暂时停止滚动。"
    },
    "controls": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示播放、暂停和重新开始的控件。"
    },
    "paused": {
      "type": "boolean | undefined",
      "required": false,
      "description": "控制滚动暂停状态，区别于指针悬停引发的临时暂停。"
    }
  },
  "events": [
    "cycle",
    "finish",
    "start",
    "update:paused"
  ],
  "slots": [
    "default"
  ],
  "members": [
    "measure",
    "pause",
    "play",
    "restart"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-marquee",
    "children": [
      {
        "tag": "div",
        "class": "sgo-marquee__viewport",
        "bindings": {
          "tabindex": "!moving && canMove ? 0 : undefined"
        },
        "children": [
          {
            "tag": "div",
            "class": "sgo-marquee__track",
            "children": [
              {
                "tag": "div",
                "class": "sgo-marquee__item",
                "children": [
                  {
                    "tag": "slot"
                  }
                ]
              },
              {
                "tag": "div",
                "class": "sgo-marquee__item",
                "aria-hidden": "true",
                "children": [
                  {
                    "tag": "slot"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "tag": "SgoButton",
        "bindings": {
          "aria-label": "action",
          "disabled": "false"
        },
        "condition": "controls && moving",
        "conditional": true
      }
    ]
  }
]
```
## marquee/MarqueeAlternate
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoMarquee } from 'sgo-ui'
const trips = ref(0)
const done = ref(false)
</script>

<template>
  <SgoMarquee
    mode="alternate"
    :loop="2"
    :speed="96"
    width="22rem"
    @cycle="trips = $event"
    @finish="done = true"
    @start="trips = 0; done = false"
  >
    设计评审 · 首页布局、主题切换、表单校验、移动端适配与交付验收
  </SgoMarquee>
  <output>{{ done ? '已完成往返' : '已完成 ' + trips + ' 个单程' }}</output>
</template>
```
## marquee/MarqueeBasic
```vue
<script setup lang="ts">
import { SgoMarquee } from 'sgo-ui'
</script>

<template>
  <SgoMarquee aria-label="服务公告">服务公告 · 周六 02:00 至 03:00 进行例行维护，请提前保存工作。</SgoMarquee>
</template>
```
## marquee/MarqueeDirection
```vue
<script setup lang="ts">
import { SgoMarquee } from 'sgo-ui'
const directions = ['left', 'right'] as const
const names = ['杭州', '深圳', '西安', '成都', '北京', '上海', '广州', '南京']
</script>

<template>
  <div class="stack">
    <SgoMarquee v-for="dir in directions" :key="dir" :direction="dir" gap="1rem" :aria-label="dir">
      <div class="tags">
        <span v-for="name in names" :key="name">{{ name }}</span>
      </div>
    </SgoMarquee>
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
.tags {
  display: flex;
  gap: 1rem;
}
.tags span {
  background: var(--sgo-color-primary-bg);
  padding: 0.25rem 0.75rem;
  border-radius: var(--sgo-border-radius);
}
</style>
```
## marquee/MarqueeOverflow
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoMarquee, SgoSwitch } from 'sgo-ui'
const long = ref(false)
</script>

<template>
  <SgoSwitch v-model="long">使用长消息</SgoSwitch>
  <SgoMarquee only-overflow width="20rem" aria-label="审核通知">
    {{ long ? '审核通过，原始文件将在七个工作日后清理，请及时下载备份。' : '审核通过' }}
  </SgoMarquee>
</template>
```
## marquee/MarqueeSpeed
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoMarquee, SgoSlider, SgoButton } from 'sgo-ui'
const speed = ref(50)
const paused = ref(false)
</script>

<template>
  <div class="stack">
    <SgoMarquee v-model:paused="paused" :speed="speed" :controls="false" :pause-on-hover="false">
      物流动态 · 货物已从杭州发出，11:00 18:00 送达。
    </SgoMarquee>
    <div class="tools">
      <SgoSlider v-model="speed" :min="10" :max="160" :step="10" width="12rem" aria-label="滚动速度" />
      <output>{{ speed }} px/s</output>
      <SgoButton @click="paused = !paused">{{ paused ? '继续' : '暂停' }}</SgoButton>
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
.tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
}
</style>
```
## marquee/MarqueeVertical
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoMarquee, SgoSegmented } from 'sgo-ui'
const direction = ref<'up' | 'down'>('up')
const directions = [
  { value: 'up', label: '向上' },
  { value: 'down', label: '向下' },
]
const events = ['09:10  提交代码', '09:18  完成检查', '09:26  构建成功', '09:30  开始部署', '09:42  验收通过']
</script>

<template>
  <SgoSegmented v-model="direction" :options="directions" aria-label="滚动方向" />
  <SgoMarquee class="panel" :direction="direction" :gap="0" height="7.5rem" :speed="24" aria-label="发布动态">
    <div v-for="item in events" :key="item" class="event">{{ item }}</div>
  </SgoMarquee>
</template>

<style scoped>
.panel {
  box-sizing: border-box;
  padding: 0.875rem 1rem;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  font-size: 0.875rem;
  line-height: 1.65;
}
.event {
  height: 2.5rem;
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--sgo-color-border);
  box-sizing: border-box;
}
</style>
```
