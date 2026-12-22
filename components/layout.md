# SgoLayout · 0.1.0-alpha.5
组织页头、侧栏、正文与页脚。局部字段排列用 Row 和 Col。
## 公开接口
```json
{
  "props": {
    "asideWidth": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "展开宽度，数字为 px，默认 14rem，最多占容器的 45%。"
    },
    "gap": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "区域间距，数字为 px。"
    },
    "placement": {
      "type": "\"start\" | \"end\" | undefined",
      "required": false,
      "description": "侧栏在正文的起始端或末端，跟随书写方向。"
    },
    "collapsedWidth": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "收起宽度，数字为 px，默认 0 隐藏并保留内部状态。"
    },
    "breakpoint": {
      "type": "number | undefined",
      "required": false,
      "description": "容器窄于此宽度时堆叠，单位 px。默认 36rem，设为 0 始终并排。"
    },
    "collapsed": {
      "type": "boolean | undefined",
      "required": false,
      "description": "侧栏是否收起，支持 v-model:collapsed。"
    }
  },
  "events": [
    "breakpoint",
    "update:collapsed"
  ],
  "slots": [
    "aside",
    "default",
    "footer",
    "header"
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
    "class": "sgo-layout",
    "children": [
      {
        "tag": "div",
        "condition": "$slots.header",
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
        "class": "sgo-layout__body",
        "children": [
          {
            "tag": "div",
            "class": "sgo-layout__aside",
            "condition": "$slots.aside && placement === 'start'",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "aside"
              }
            ]
          },
          {
            "tag": "div",
            "class": "sgo-layout__content",
            "children": [
              {
                "tag": "slot"
              }
            ]
          },
          {
            "tag": "div",
            "class": "sgo-layout__aside",
            "condition": "$slots.aside && placement === 'end'",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "aside"
              }
            ]
          }
        ]
      },
      {
        "tag": "div",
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
## shell/Basic
```vue
<script setup lang="ts">
import { SgoLayout, SgoProgress } from 'sgo-ui'
</script>
<template>
  <SgoLayout :aside-width="144" :gap="12">
    <template #header
      ><header>我的工作区 <small>本周概览</small></header></template
    >
    <template #aside><aside>正在进行 · 3</aside></template>
    <article>
      <strong>品牌视觉更新</strong>
      <p>海报设计与图标校对</p>
      <SgoProgress aria-label="项目完成度" :percent="68" width="100%" />
    </article>
    <template #footer><footer>最近更新　今天 10:30</footer></template>
  </SgoLayout>
</template>
<style scoped>
header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-weight: 600;
}
small,
footer,
p {
  color: var(--sgo-color-text-secondary);
  font-weight: 400;
}
footer {
  font-size: var(--sgo-font-size-sm);
  text-align: end;
}
aside,
article {
  padding: 1rem;
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-fill-tertiary);
}
aside {
  color: var(--sgo-color-primary-text);
  background: var(--sgo-color-primary-bg);
}
</style>
```
## shell/Rail
```vue
<script setup lang="ts">
import { Folder, Images, Archive } from '@lucide/vue'
import { ref } from 'vue'
import { SgoButton, SgoLayout } from 'sgo-ui'
const icons = [Folder, Images, Archive]
const selected = ref(0)
const names = ['项目', '素材', '归档']
</script>
<template>
  <SgoLayout :aside-width="132" :collapsed-width="48" :breakpoint="0">
    <template #aside="{ collapsed }">
      <nav aria-label="工作区导航">
        <SgoButton
          v-for="(name, i) in names"
          :key="name"
          :variant="i === selected ? 'filled' : 'text'"
          :color="i === selected ? 'primary' : 'default'"
          :aria-label="name"
          :aria-pressed="i === selected"
          @click="selected = i"
          :title="collapsed ? name : undefined"
          ><template #icon><component :is="icons[i]" aria-hidden="true" /></template
          ><template v-if="!collapsed">{{ name }}</template></SgoButton
        >
      </nav>
    </template>
    <template #default="{ collapsed, toggle }">
      <SgoButton size="small" :aria-expanded="!collapsed" @click="toggle">{{
        collapsed ? '展开导航' : '精简导航'
      }}</SgoButton>
      <h3>{{ names[selected] }}</h3>
      {{ ['春日计划 · 进行中', '摄影原片 · 24 张', '冬季特刊 · 已完成'][selected] }}
    </template>
  </SgoLayout>
</template>
<style scoped>
nav {
  display: grid;
  gap: 0.4rem;
  padding-inline-end: 4px;
  border-inline-end: 1px solid var(--sgo-color-border);
}
</style>
```
## shell/Review
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoLayout } from 'sgo-ui'
const collapsed = ref(false)
</script>
<template>
  <SgoLayout
    v-model:collapsed="collapsed"
    class="review"
    placement="end"
    :breakpoint="480"
    :aside-width="192"
    :gap="12"
  >
    <template #header="{ toggle }">
      <header>
        内容审阅<SgoButton size="small" :aria-expanded="!collapsed" @click="toggle">{{
          collapsed ? '查看批注' : '隐藏批注'
        }}</SgoButton>
      </header>
    </template>
    <article>
      <small>品牌手册 / 03</small>
      <h3>留白与节奏</h3>
      把标题放在画面左侧，给主视觉留出呼吸空间。
    </article>
    <template #aside="{ stacked }">
      <aside>
        <strong>{{ stacked ? '文末批注' : '页边批注' }}</strong>
        <p>周宁 · 10:24</p>
        建议再增加一行图注。
      </aside>
    </template>
  </SgoLayout>
</template>
<style scoped>
.review {
  font-size: var(--sgo-font-size-md);
  line-height: 1.7;
}
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 600;
}
article,
aside {
  padding: 1rem;
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-fill-tertiary);
}
article {
  background: var(--sgo-color-primary-bg);
}
small {
  color: var(--sgo-color-primary-text);
}
p {
  margin: 0.75rem 0 0.25rem;
  color: var(--sgo-color-text-secondary);
}
</style>
```
## shell/Team
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoLayout, SgoSkeleton, SgoBadge, SgoAvatar, SgoSwitch, SgoCard, SgoButton } from 'sgo-ui'
const loading=ref(false)
const count=ref(12)
</script>
<template>
  <SgoLayout aside-width="10rem">
    <template #header><SgoSwitch v-model="loading">模拟首屏加载</SgoSwitch></template>
    <template #aside><div class="person"><SgoBadge :count="count" :label="count+' 条待办'"><SgoAvatar size="large">林</SgoAvatar></SgoBadge>林清</div></template>
    <SgoSkeleton :loading="loading" :rows="2" active>
      <SgoCard title="团队待办">
        <div class="tasks"><output aria-live="polite">{{ count ? '剩余 '+count+' 条待办' : '全部完成' }}</output>
        <SgoButton :disabled="!count" @click="count=0">全部完成</SgoButton></div>
      </SgoCard>
    </SgoSkeleton>
  </SgoLayout>
</template>
<style scoped>
.person,.tasks{display:flex;align-items:center;gap:1.25rem;flex-wrap:wrap}
.person{padding:1rem;background:var(--sgo-color-fill-tertiary);border-radius:var(--sgo-border-radius)}
.tasks{justify-content:space-between}
</style>
```
