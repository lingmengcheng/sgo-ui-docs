# SgoTimeline · 0.1.0-alpha.5
按时间顺序展示历史事件，支持组合 SgoTimelineItem。
## 公开接口
```json
{
  "props": {
    "items": {
      "type": "readonly TimelineEntry[] | undefined",
      "required": false,
      "description": "按原始顺序提供事件。更新或插入数据时请提供稳定的 id。"
    },
    "reverse": {
      "type": "boolean | undefined",
      "required": false,
      "description": "倒序渲染节点，阅读顺序同步变化。数据插槽的 index 始终指向原数组。"
    },
    "mode": {
      "type": "\"right\" | \"left\" | \"alternate\" | undefined",
      "required": false,
      "description": "纵向布局的轴线位置。交错模式下按展示顺序分配左右位置。"
    },
    "direction": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "横向适合少量里程碑，窄容器自动恢复为纵向。"
    },
    "orientation": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "主轴方向，优先于 direction。"
    },
    "titleSpan": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "对侧时间列宽度。数字按像素处理。"
    },
    "variant": {
      "type": "\"outlined\" | \"filled\" | undefined",
      "required": false,
      "description": "节点采用实心或空心样式。"
    },
    "timePosition": {
      "type": "\"top\" | \"bottom\" | \"opposite\" | undefined",
      "required": false,
      "description": "时间位于标题上方、内容下方或轴线另一侧。"
    },
    "lineStyle": {
      "type": "\"solid\" | \"dashed\" | \"dotted\" | \"none\" | undefined",
      "required": false,
      "description": "节点之间的连线样式，可由单个节点覆盖。"
    },
    "pending": {
      "type": "string | boolean | undefined",
      "required": false,
      "description": "在最新一端展示等待项，true 使用当前语言的加载文案。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制节点大小、字号和默认间距，未指定时继承全局配置。"
    },
    "gap": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "相邻事件的间距，数字按 px 处理，也可使用 CSS 长度。"
    }
  },
  "events": [],
  "slots": [
    "pending",
    "dot",
    "time",
    "title",
    "default",
    "empty"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "ol",
    "class": "sgo-timeline",
    "role": "list",
    "children": [
      {
        "tag": "SgoTimelineItem",
        "condition": "reverse && (pending || $slots.pending)",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "pending"
          }
        ]
      },
      {
        "tag": "template",
        "condition": "rows",
        "conditional": true,
        "children": [
          {
            "tag": "SgoTimelineItem",
            "children": [
              {
                "tag": "template",
                "condition": "$slots.dot",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "dot"
                  }
                ]
              },
              {
                "tag": "template",
                "condition": "$slots.time",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "time"
                  }
                ]
              },
              {
                "tag": "template",
                "condition": "$slots.title",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "title"
                  }
                ]
              },
              {
                "tag": "template",
                "condition": "$slots.default",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot"
                  }
                ]
              }
            ]
          },
          {
            "tag": "li",
            "condition": "!rows.length && !pending && !$slots.pending && $slots.empty",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "empty"
              }
            ]
          }
        ]
      },
      {
        "tag": "Entries",
        "conditional": true
      },
      {
        "tag": "SgoTimelineItem",
        "condition": "!reverse && (pending || $slots.pending)",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "pending"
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
## timeline/TimeCustom
```vue
<script setup lang="ts">
import { SgoTimeline, SgoTag, type TimelineEntry } from 'sgo-ui'
import { Rocket, Wrench, Package } from '@lucide/vue'

const releases = [
  {
    id: '2.0.0',
    time: '04 月 18 日',
    datetime: '2026-04-18',
    title: '工作台改版',
    icon: Rocket,
    content: '重新整理常用操作，支持键盘快速切换项目。',
    changes: ['按 Ctrl + K 打开命令面板', '可将常用项目固定在侧栏顶部'],
  },
  {
    id: '1.2.1',
    time: '04 月 02 日',
    datetime: '2026-04-02',
    title: '修复文件导出',
    icon: Wrench,
    status: 'success',
    content: '修复文件名包含空格时下载失败的问题。',
    changes: [],
  },
  {
    id: '1.2.0',
    time: '03 月 16 日',
    datetime: '2026-03-16',
    title: '团队空间',
    icon: Package,
    status: 'info',
    content: '团队成员可以共享项目与归档记录。',
    changes: ['可按邮箱邀请协作者', '新增只读访客权限'],
  },
] satisfies (TimelineEntry & { changes: string[] })[]
</script>
<template>
  <SgoTimeline :items="releases" time-position="opposite" aria-label="版本记录" gap="2rem">
    <template #title="{ item, index }">
      <div class="heading">
        <span>{{ item.title }}</span>
        <span class="version">v{{ item.id }}</span>
        <SgoTag v-if="index === 0" status="primary">最新</SgoTag>
      </div>
    </template>
    <template #default="{ item, index }">
      {{ item.content }}
      <details v-if="releases[index].changes.length">
        <summary>查看 {{ releases[index].changes.length }} 项变更</summary>
        <ul>
          <li v-for="change in releases[index].changes" :key="change">{{ change }}</li>
        </ul>
      </details>
    </template>
  </SgoTimeline>
</template>
<style scoped>
.heading {
  display: flex;
  align-items: center;
  gap: 0.25rem 0.6rem;
  flex-wrap: wrap;
}
.version {
  font-weight: 400;
  font-size: 0.9em;
  color: var(--sgo-color-text-secondary);
  font-variant-numeric: tabular-nums;
}
details {
  margin-top: 0.45rem;
}
summary {
  color: var(--sgo-color-primary-text);
  cursor: pointer;
  width: fit-content;
}
summary:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
ul {
  margin: 0.5rem 0 0;
  padding: 0.65rem 1rem 0.65rem 2rem;
  max-width: 30rem;
  background: var(--sgo-color-bg-container);
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  color: var(--sgo-color-text);
}
</style>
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
## timeline/TimeList
```vue
<script setup lang="ts">
import { SgoTimeline, SgoSwitch } from 'sgo-ui'
import { ref } from 'vue'
const items = [
  { id: 1, time: '08:20', title: '包裹已揽收', content: '上海 · 徐汇营业点' },
  { id: 2, time: '11:45', title: '已到达分拨中心', content: '上海 · 虹桥分拨中心' },
  { id: 3, time: '15:10', title: '正在派送', content: '预计 18:00 前送达', status: 'success' },
] as const
const reverse = ref(true)
</script>
<template>
  <SgoSwitch v-model="reverse">最新在前</SgoSwitch>
  <SgoTimeline :items="items" :reverse="reverse" aria-label="物流记录" time-position="opposite" title-span="7em" variant="outlined" />
</template>
```
## timeline/TimeMode
```vue
<script setup lang="ts">
import { SgoTimeline, SgoButton, SgoSpaceCompact } from 'sgo-ui'
import { ref } from 'vue'
const items = [
  { time: '3 月 5 日', title: '需求评审', content: '确认第一版功能范围' },
  { placement:'start', time: '3 月 12 日', title: '原型验证', content: '完成首轮可用性测试' },
  { time: '3 月 20 日', title: '灰度上线', content: '面向首批用户开放' },
  { time: '3 月 28 日', title: '正式发布', content: '所有用户均可使用', status: 'success' },
] as const
const modes = { left: '靠左', alternate: '交错', right: '靠右' }
const mode = ref<keyof typeof modes>('alternate')
</script>
<template>
  <SgoSpaceCompact aria-label="轴线位置"
    ><SgoButton
      v-for="(text, key) in modes"
      :key="key"
      :aria-pressed="mode === key"
      :color="mode === key ? 'primary' : 'default'" :variant="mode === key ? 'solid' : 'outlined'"
      @click="mode = key"
      >{{ text }}</SgoButton
    ></SgoSpaceCompact
  >
  <SgoTimeline :items="items" :mode="mode" time-position="bottom" aria-label="项目里程碑" />
</template>
```
## timeline/TimePending
```vue
<script setup lang="ts">
import { SgoTimeline, SgoButton } from 'sgo-ui'
import { ref } from 'vue'
const done = ref(false)
const checks = [
  { id: 1, title: '资料已提交', time: '09:15' },
  { id: 2, title: '系统校验通过', time: '09:16' },
]
const approved = { id: 3, title: '审核通过', time: '10:20', status: 'success' } as const
</script>
<template>
  <SgoButton variant="outlined" color="primary" @click="done = !done">{{ done ? '重置示例' : '模拟审核通过' }}</SgoButton>
  <SgoTimeline
    :items="done ? [...checks, approved] : checks"
    :pending="done ? false : '等待人工审核'"
    aria-label="申请进度"
  />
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
