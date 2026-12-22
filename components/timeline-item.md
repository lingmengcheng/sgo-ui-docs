# SgoTimelineItem · 0.1.0-alpha.5
表示时间线中的一个事件，配合 SgoTimeline 使用。
## 公开接口
```json
{
  "props": {
    "id": {
      "type": "string | number | undefined",
      "required": false,
      "description": "列表中稳定且唯一的标识。"
    },
    "title": {
      "type": "string | undefined",
      "required": false,
      "description": "时间节点标题。"
    },
    "time": {
      "type": "string | undefined",
      "required": false,
      "description": "展示的时间文本，由业务方负责格式化。"
    },
    "datetime": {
      "type": "string | undefined",
      "required": false,
      "description": "可由浏览器解析的日期或时间，例如 2026-12-14。省略时仅输出普通文本。"
    },
    "icon": {
      "type": "Component | undefined",
      "required": false,
      "description": "使用按需导入的图标替代圆点。自定义 dot 插槽优先。"
    },
    "side": {
      "type": "\"right\" | \"left\" | undefined",
      "required": false,
      "description": "交错模式下指定正文在轴线的哪一侧。窄屏下回退到单列。"
    },
    "placement": {
      "type": "\"start\" | \"end\" | undefined",
      "required": false,
      "description": "交错布局时指定节点所在侧，优先于 side。"
    },
    "lineStyle": {
      "type": "\"solid\" | \"dashed\" | \"dotted\" | \"none\" | undefined",
      "required": false,
      "description": "单独指定当前节点通向下一项的连线，none 可分隔不同阶段。"
    },
    "lineColor": {
      "type": "string | undefined",
      "required": false,
      "description": "当前节点之后的连接线颜色，不修改圆点颜色。"
    },
    "content": {
      "type": "string | undefined",
      "required": false,
      "description": "主体内容，普通字符串按文本展示。"
    },
    "status": {
      "type": "SgoColorName | undefined",
      "required": false,
      "description": "使用主题提供的语义色。"
    },
    "color": {
      "type": "string | undefined",
      "required": false,
      "description": "自定义 CSS 颜色，优先于语义色。"
    },
    "hollow": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用空心时间节点。"
    },
    "loading": {
      "type": "boolean | undefined",
      "required": false,
      "description": "用加载状态表示尚未完成的时间节点。"
    }
  },
  "events": [],
  "slots": [
    "default",
    "dot",
    "time",
    "title"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "li",
    "class": "sgo-timeline-item",
    "children": [
      {
        "tag": "span",
        "class": "dot",
        "children": [
          {
            "tag": "slot",
            "name": "dot",
            "children": [
              {
                "tag": "span",
                "role": "status",
                "bindings": {
                  "aria-label": "locale.loading ?? zhCN.loading"
                },
                "condition": "loading",
                "conditional": true,
                "children": [
                  {
                    "tag": "Spinner"
                  }
                ]
              },
              {
                "tag": "SgoIcon",
                "condition": "icon",
                "conditional": true
              },
              {
                "tag": "i",
                "aria-hidden": "true",
                "conditional": true
              }
            ]
          }
        ]
      },
      {
        "tag": "component",
        "class": "sgo-timeline-time",
        "condition": "time || $slots.time",
        "is": "datetime ? 'time' : 'div'",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "time"
          }
        ]
      },
      {
        "tag": "div",
        "class": "sgo-timeline-main",
        "condition": "title || $slots.title || content || $slots.default",
        "conditional": true,
        "children": [
          {
            "tag": "div",
            "class": "title",
            "condition": "title || $slots.title",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "title"
              }
            ]
          },
          {
            "tag": "div",
            "class": "body",
            "condition": "content || $slots.default",
            "conditional": true,
            "children": [
              {
                "tag": "slot"
              }
            ]
          }
        ]
      }
    ]
  }
]
```
## timeline/TimeBasic
```vue
<script setup lang="ts">
import { SgoTimeline, SgoTimelineItem } from 'sgo-ui'
</script>
<template>
  <SgoTimeline aria-label="会议日程">
    <SgoTimelineItem time="09:00" title="签到入场" />
    <SgoTimelineItem time="09:30" title="产品演示" />
    <SgoTimelineItem time="10:15" title="现场问答" />
  </SgoTimeline>
</template>
```
## timeline/TimeDot
```vue
<script setup lang="ts">
import { SgoTimeline, SgoTimelineItem } from 'sgo-ui'
</script>
<template>
  <SgoTimeline aria-label="阅读进度">
    <SgoTimelineItem title="第一章 · 安装" status="success" />
    <SgoTimelineItem title="第二章 · 快速开始">
      <template #dot><span class="current" aria-hidden="true">2</span></template>
      正在阅读
    </SgoTimelineItem>
    <SgoTimelineItem title="第三章 · 主题配置" hollow status="info" />
  </SgoTimeline>
</template>
<style scoped>
.current {
  display: grid;
  place-items: center;
  width: 1.5em;
  height: 1.5em;
  border-radius: 50%;
  background: var(--sgo-color-primary-bg);
  color: var(--sgo-color-primary-text);
  font-weight: 600;
}
</style>
```
## timeline/TimeHorizontal
```vue
<script setup lang="ts">
import { SgoTimeline, SgoTimelineItem } from 'sgo-ui'
</script>
<template>
  <SgoTimeline orientation="horizontal" aria-label="展览日程">
    <SgoTimelineItem time="6 月 1 日" title="开放报名" />
    <SgoTimelineItem time="6 月 15 日" title="作品征集" />
    <SgoTimelineItem time="7 月 5 日" title="专家评审" />
    <SgoTimelineItem time="7 月 12 日" title="成果展览" />
  </SgoTimeline>
</template>
```
## timeline/TimeSize
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoTimeline, SgoTimelineItem, type SgoSize } from 'sgo-ui'
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>
<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="时间线尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <SgoTimeline :size="size" gap="1em" aria-label="操作记录">
      <SgoTimelineItem time="10:12" title="创建项目" />
      <SgoTimelineItem time="10:25" title="邀请成员" />
    </SgoTimeline>
  </div>
</template>
<style scoped>
.size-demo {
  width: 100%;
  justify-items: start;
  display: grid;
  gap: 1rem;
}
</style>
```
## timeline/TimeStatus
```vue
<script setup lang="ts">
import { SgoTimeline, SgoTimelineItem } from 'sgo-ui'
import { CircleCheck, TriangleAlert, CircleX } from '@lucide/vue'
</script>
<template>
  <SgoTimeline aria-label="部署日志">
    <SgoTimelineItem
      :icon="CircleCheck"
      status="success"
      time="14:00"
      title="构建成功"
      line-color="var(--sgo-color-success)"
    />
    <SgoTimelineItem :icon="TriangleAlert" status="warning" time="14:02" title="检测到配置变更" />
    <SgoTimelineItem :icon="CircleX" status="danger" time="14:03" title="发布中断" line-style="dashed"
      >生产环境缺少配置项，已保留上一版本。</SgoTimelineItem
    >
    <SgoTimelineItem hollow status="info" title="等待重新发布" />
  </SgoTimeline>
</template>
```
