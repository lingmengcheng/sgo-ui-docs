# SgoCard · 0.1.0-alpha.5
将同一对象的内容组成卡片，标题可省略。
## 公开接口
```json
{
  "props": {
    "title": {
      "type": "string | undefined",
      "required": false,
      "description": "标题文本，可通过标题区域的插槽自定义内容。"
    },
    "description": {
      "type": "string | undefined",
      "required": false,
      "description": "标题下方的补充说明。"
    },
    "bordered": {
      "type": "boolean | undefined",
      "required": false,
      "description": "绘制容器边框。"
    },
    "variant": {
      "type": "\"outlined\" | \"borderless\" | undefined",
      "required": false,
      "description": "边框外观，指定后优先于 bordered。"
    },
    "hoverable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "悬停或键盘聚焦时轻抬卡片，加载和减少动态效果时保持静止。"
    },
    "divided": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否显示头部和页脚与正文之间的分隔线，独立于外边框。"
    },
    "shadow": {
      "type": "\"never\" | \"hover\" | \"always\" | undefined",
      "required": false,
      "description": "控制阴影常显、悬浮显示或隐藏。"
    },
    "loading": {
      "type": "Loading | undefined",
      "required": false,
      "description": "标记等待状态，完成后由调用方恢复。"
    },
    "loadingText": {
      "type": "string | undefined",
      "required": false,
      "description": "加载时显示的说明，默认使用内置文案。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "width": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "宽度。数字和纯数字字符串按 px 处理，支持带单位的 CSS 长度。"
    },
    "radius": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "自定义圆角，省略时沿用主题设置。"
    },
    "padding": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "内边距，数字按 px 处理。"
    },
    "bodyPadding": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "单独覆盖内容区内边距。"
    }
  },
  "events": [],
  "slots": [
    "actions",
    "cover",
    "default",
    "description",
    "extra",
    "footer",
    "header",
    "loading",
    "loadingIcon"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-card",
    "bindings": {
      "aria-busy": "isLoading || undefined"
    },
    "children": [
      {
        "tag": "div",
        "class": "sgo-card__cover",
        "condition": "$slots.cover",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "cover"
          }
        ]
      },
      {
        "tag": "div",
        "class": "sgo-card__header",
        "condition": "$slots.header || title || $slots.extra || description || $slots.description",
        "conditional": true,
        "children": [
          {
            "tag": "div",
            "class": "sgo-card__heading",
            "condition": "$slots.header || title || description || $slots.description",
            "conditional": true,
            "children": [
              {
                "tag": "div",
                "class": "sgo-card__title",
                "condition": "$slots.header || title",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "header"
                  }
                ]
              },
              {
                "tag": "div",
                "class": "sgo-card__description",
                "condition": "$slots.description || description",
                "conditional": true,
                "children": [
                  {
                    "tag": "slot",
                    "name": "description"
                  }
                ]
              }
            ]
          },
          {
            "tag": "div",
            "class": "sgo-card__extra",
            "condition": "$slots.extra",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "extra"
              }
            ]
          }
        ]
      },
      {
        "tag": "div",
        "class": "sgo-card__body",
        "bindings": {
          "aria-busy": "isLoading || undefined"
        },
        "children": [
          {
            "tag": "div",
            "class": "sgo-card__content",
            "children": [
              {
                "tag": "slot"
              }
            ]
          },
          {
            "tag": "div",
            "class": "sgo-card__loading",
            "condition": "showLoading",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "loading",
                "children": [
                  {
                    "tag": "SgoLoading",
                    "children": [
                      {
                        "tag": "template",
                        "condition": "$slots.loadingIcon",
                        "conditional": true,
                        "children": [
                          {
                            "tag": "slot",
                            "name": "loadingIcon"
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
      },
      {
        "tag": "div",
        "class": "sgo-card__actions",
        "condition": "$slots.actions",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "actions"
          }
        ]
      },
      {
        "tag": "div",
        "class": "sgo-card__footer",
        "condition": "$slots.footer",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "footer"
          }
        ]
      }
    ]
  }
]
```
## card/CardActions
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoInput, SgoButton } from 'sgo-ui'
const title = ref('产品研发协作空间')
const draft = ref('')
const editing = ref(false)
const saved = ref(false)
function edit() {
  draft.value = title.value
  editing.value = true
}
function save() {
  title.value = draft.value.trim()
  editing.value = false
  saved.value = true
}
</script>

<template>
  <SgoCard :title="title" description="工作区名称" width="28rem">
    <template v-if="!editing" #extra>
      <SgoButton variant="text"
        @click="edit"
        >编辑</SgoButton
      >
    </template>
    <SgoInput v-if="editing" v-model.trim="draft" width="100%" aria-label="工作区名称" :maxlength="60" />
    <span v-else>{{ saved ? '名称已更新' : '仅工作区成员可见' }}</span>
    <template v-if="editing" #footer>
      <SgoButton
        color="primary" variant="solid"
        :disabled="!draft.trim()"
        @click="save"
        >保存</SgoButton
      >
      <SgoButton @click="editing = false">取消</SgoButton>
    </template>
  </SgoCard>
</template>
```
## card/CardBasic
```vue
<script setup lang="ts">
import { SgoCard } from 'sgo-ui'
</script>

<template>
  <SgoCard>本周的项目周报已生成，可以在工作区中查看。</SgoCard>
</template>
```
## card/CardCover
```vue
<script setup lang="ts">
import { SgoCard, SgoProgress, SgoTag } from 'sgo-ui'
</script>

<template>
  <SgoCard width="22rem" radius="8" :divided="false" body-padding="1.25rem">
    <template #cover>
      <svg class="cover" viewBox="0 0 320 100" aria-hidden="true">
        <path d="M0 80 Q65 4 152 54 T320 28 V100 H0Z" fill="currentColor" opacity=".25" />
        <path d="M0 92 C114 97 167 -25 320 68 V100 H0Z" fill="currentColor" opacity=".6" />
        <circle cx="254" cy="26" r="12" fill="currentColor" />
      </svg>
    </template>
    <template #header>设计系统 <SgoTag status="primary">第三期</SgoTag></template>
    <SgoProgress :percentage="72" width="100%" aria-label="完成进度" />
  </SgoCard>
</template>

<style scoped>
.cover {
  display: block;
  width: 100%;
  color: var(--sgo-color-primary);
  background: color-mix(in srgb, var(--sgo-color-primary) 9%, var(--sgo-color-bg-container));
}
</style>
```
## card/CardHeading
```vue
<script setup lang="ts">
import { SgoCard, SgoTag } from 'sgo-ui'
</script>
<template>
  <div class="projects">
    <SgoCard title="设计资源" description="设计组">
      整理图标与配色规范。
      <template #footer><SgoTag status="success">已完成</SgoTag> 12 项任务</template>
    </SgoCard>
    <SgoCard title="组件文档" description="前端组">
      补充表单校验、键盘操作和深色主题的使用说明，并逐项验证移动端的展示效果。
      <template #footer><SgoTag status="primary">进行中</SgoTag> 18 项任务</template>
    </SgoCard>
  </div>
</template>
<style scoped>
.projects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: 1rem;
  width: 100%;
  max-width: 42rem;
}
</style>
```
## card/CardMotion
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoSwitch } from 'sgo-ui'
const loading = ref(false)
const selected = ref('')
const items = [
  ['项目概览', '轻抬', ''],
  ['作品集', '微缩放', 'sgo-hover-zoom'],
  ['更新记录', '水平移动', 'sgo-hover-nudge'],
]
</script>
<template>
  <SgoSwitch v-model="loading">模拟加载</SgoSwitch>
  <div class="entries">
    <SgoCard v-for="[title,effect,motion] in items" :key="title" :hoverable="!motion"
      :class="motion" :loading="loading" :padding="18">
      <small>{{ effect }}</small>
      <button type="button" @click="selected=title">{{ title }} <span aria-hidden="true">→</span></button>
    </SgoCard>
  </div>
  <output aria-live="polite">{{ selected ? '已选择 '+selected : '请选择入口' }}</output>
</template>
<style scoped>
.entries{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));gap:1rem;width:100%;padding:.5rem}
small{color:var(--sgo-color-text-secondary)}
button{display:flex;justify-content:space-between;width:100%;margin-top:.5rem;border:0;padding:0;background:none;color:inherit;font:inherit;cursor:pointer}
span{color:var(--sgo-color-primary-text)}
</style>
```
## card/CardRefresh
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoCountUp, SgoButton, SgoLoading, SgoSwitch } from 'sgo-ui'
const busy = ref(false)
const amount = ref(2580.36)
const precise = ref(true)
async function refresh() {
  busy.value = true
  await new Promise((resolve) => setTimeout(resolve, 1100))
  amount.value += 120.25

  busy.value = false
}
</script>

<template>
  <SgoCard title="今日成交" width="24rem" :loading="busy">
    <template #extra>
      <SgoButton variant="text" :disabled="busy" @click="refresh">刷新</SgoButton>
    </template>
    <template #loading><SgoLoading text="正在同步成交金额" /></template>
    <SgoCountUp :value="amount" :precision="precise ? 2 : 0" prefix="¥" />
    <template #footer><SgoSwitch v-model="precise">保留两位小数</SgoSwitch></template>
  </SgoCard>
</template>
```
## card/CardSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoCard, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoCard :size="size" title="项目摘要">本周完成了 8 项任务。</SgoCard>
    </div>
  </div>
</template>

<style scoped>
.size-demo {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
  gap: 1.25rem;
  width: 100%;
}
.sample {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  width: 100%;
  min-height: 2.5rem;
}
</style>
```
## card/CardSpacing
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoSwitch } from 'sgo-ui'
const flush = ref(true)
const tasks = [
  { name: '需求评审', status: '已完成' },
  { name: '交互走查', status: '进行中' },
  { name: '试用反馈', status: '待开始' },
]
</script>

<template>
  <SgoSwitch v-model="flush">移除正文内边距</SgoSwitch>
  <SgoCard title="迭代计划" :body-padding="flush ? 0 : '1rem'">
    <ul>
      <li v-for="task in tasks" :key="task.name">
        <span>{{ task.name }}</span>
        <span class="status">{{ task.status }}</span>
      </li>
    </ul>
  </SgoCard>
</template>

<style scoped>
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1rem;
  background: var(--sgo-color-bg-page);
}
li + li {
  border-top: 1px solid var(--sgo-color-border);
}
li:last-child {
  border-radius: 0 0 var(--sgo-border-radius) var(--sgo-border-radius);
}
.status {
  color: var(--sgo-color-text-secondary);
}
</style>
```
## card/CardStyle
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoSwitch } from 'sgo-ui'
const bordered = ref(true)
const divided = ref(true)
</script>

<template>
  <SgoSwitch v-model="bordered">外边框</SgoSwitch>
  <SgoSwitch v-model="divided">分隔线</SgoSwitch>
  <div class="cards">
    <SgoCard :variant="bordered ? 'outlined' : 'borderless'" :divided="divided" title="无阴影">never</SgoCard>
    <SgoCard :variant="bordered ? 'outlined' : 'borderless'" :divided="divided" title="悬停阴影" hoverable>hoverable</SgoCard>
    <SgoCard :variant="bordered ? 'outlined' : 'borderless'" :divided="divided" title="常驻阴影" shadow="always">always</SgoCard>
  </div>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  gap: 1rem;
  width: 100%;
}
</style>
```
