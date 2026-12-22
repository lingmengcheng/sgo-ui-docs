# SgoMasonry · 0.1.0-alpha.5
为内容叠加可见水印，访问权限仍由业务系统控制。
## 公开接口
```json
{
  "props": {
    "items": {
      "type": "readonly (string | number)[]",
      "required": true,
      "description": "按阅读顺序排列的唯一键，插槽通过键读取业务内容。"
    },
    "minColumnWidth": {
      "type": "number | undefined",
      "required": false,
      "description": "期望的最小列宽，单位 px，窄容器退为单列。"
    },
    "gap": {
      "type": "number | undefined",
      "required": false,
      "description": "水平与垂直间距，单位 px。"
    },
    "columns": {
      "type": "number | undefined",
      "required": false,
      "description": "最大列数，受最小列宽和条目数限制，默认自动。"
    },
    "rowGap": {
      "type": "number | undefined",
      "required": false,
      "description": "独立行距，单位 px，未传时沿用 gap。"
    },
    "order": {
      "type": "\"shortest\" | \"sequential\" | undefined",
      "required": false,
      "description": "shortest 优先填短列，sequential 按阅读顺序轮流放置。"
    }
  },
  "events": [
    "layout"
  ],
  "slots": [
    "default",
    "empty"
  ],
  "members": [
    "relayout"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-masonry",
    "bindings": {
      "role": "items.length ? 'list' : undefined"
    },
    "children": [
      {
        "tag": "slot",
        "name": "empty",
        "condition": "!items.length",
        "conditional": true
      },
      {
        "tag": "div",
        "class": "sgo-masonry__item",
        "role": "listitem",
        "children": [
          {
            "tag": "slot"
          }
        ]
      }
    ]
  }
]
```
## masonry/Basic
```vue
<script setup lang="ts">
import { SgoMasonry } from 'sgo-ui'
const notes = [
  ['本周计划', '完成新版图标的尺寸校对，周五前提交评审。'],
  ['会议纪要', '首页采用暖色方案。'],
  ['待确认', '首屏文案、产品照片和移动端裁切比例需要一起确认。'],
  ['项目进度', '第二轮校对已结束。'],
  ['团队日历', '周四 14:00 设计分享，主题是如何组织留白。'],
  ['归档', '春季手册已发布。'],
]
</script>
<template>
  <SgoMasonry :items="notes.map((note) => note[0])" :columns="3" :min-column-width="140" :gap="12">
    <template #default="{ item, index }">
      <article>
        <strong>{{ item }}</strong>
        <p>{{ notes[index][1] }}</p>
      </article>
    </template>
  </SgoMasonry>
</template>
<style scoped>
article {
  padding: 1rem;
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-fill-tertiary);
  font-size: var(--sgo-font-size-md);
}
strong {
  color: var(--sgo-color-primary-text);
}
p {
  margin: 0.5rem 0 0;
  line-height: 1.65;
}
</style>
```
## masonry/Gallery
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoMasonry } from 'sgo-ui'
const sequential = ref(false)
const columns = ref(0)
const items = ['暮色', '青山', '远山', '晨光', '山谷', '落日']
</script>
<template>
  <div class="gallery">
    <header>
      <SgoButton size="small" @click="sequential = !sequential"
        >切换为{{ sequential ? '短列优先' : '顺序轮排' }}</SgoButton
      >
      <output>{{ sequential ? '顺序轮排' : '短列优先' }} · {{ columns }} 列</output>
    </header>
    <SgoMasonry
      :items="items"
      :columns="3"
      :min-column-width="128"
      :gap="12"
      :row-gap="20"
      :order="sequential ? 'sequential' : 'shortest'"
      @layout="columns = $event.columns"
    >
      <template #default="{ item, index }">
        <figure>
          <img
            :src="'./landscape-' + (index % 3) + '.jpg'"
            alt=""
            :style="{ aspectRatio: ['4/5', '5/3', '1', '3/2', '4/5', '5/3'][index] }"
          />
          <figcaption>0{{ index + 1 }}　{{ item }}</figcaption>
        </figure>
      </template>
    </SgoMasonry>
  </div>
</template>
<style scoped>
.gallery {
  width: 100%;
  min-width: 0;
}
header {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
}
output {
  color: var(--sgo-color-text-secondary);
}
figure {
  margin: 0;
}
img {
  display: block;
  width: 100%;
  object-fit: cover;
  border-radius: var(--sgo-border-radius);
}
figcaption {
  margin-top: 0.4rem;
  font-size: var(--sgo-font-size-md);
}
</style>
```
## masonry/Interactive
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Plus, Undo2, X } from '@lucide/vue'
import { SgoMasonry, SgoButton } from 'sgo-ui'

const prints = [
  ['落日航线', '#ffb37c', '#fff3c7', '#ba422c', 122],
  ['潮汐', '#b7e0e3', '#faf6de', '#1b596d', 166],
  ['折光', '#f9e4c3', '#f28753', '#713d46', 106],
  ['松间月', '#84aaa0', '#ffe9bb', '#204842', 154],
  ['粉雾', '#f4c6c3', '#fff0da', '#a34056', 118],
  ['夜曲', '#34466c', '#ffcb91', '#151e3a', 142],
  ['沙丘', '#ffc889', '#ffedc6', '#98412d', 132],
  ['浮岛', '#9ccadc', '#faf1da', '#214863', 158],
] as const
const ids = ref([0, 1, 2, 3, 4, 5])
const previous = ref<number[]>()
function change(next: number[]) {
  previous.value = ids.value
  ids.value = next
}
function add() {
  const id = prints.findIndex((_, id) => !ids.value.includes(id))
  if (id >= 0) change([id, ...ids.value])
}
function undo() {
  if (previous.value) ids.value = previous.value
  previous.value = undefined
}
</script>
<template>
  <div class="collection">
    <div class="actions">
      <SgoButton type="primary" :disabled="ids.length === prints.length" @click="add"
        ><template #icon><Plus /></template>加入海报</SgoButton
      >
      <SgoButton :disabled="!previous" @click="undo"
        ><template #icon><Undo2 /></template>撤销</SgoButton
      >
      <SgoButton type="text" :disabled="!ids.length" @click="change([])">清空</SgoButton>
      <span role="status">{{ ids.length }} / {{ prints.length }}</span>
    </div>
    <SgoMasonry :items="ids" :min-column-width="152" :columns="3" :gap="12">
      <template #empty><p>收藏夹为空，加入一张海报试试。</p></template>
      <template #default="{ item }">
        <figure class="sgo-animate-fade-in">
          <svg
            :viewBox="'0 0 200 ' + prints[+item][4]"
            aria-hidden="true"
            :style="{ background: prints[+item][1], color: prints[+item][3] }"
          >
            <circle
              :cx="+item % 2 ? 135 : 68"
              :cy="prints[+item][4] * 0.41"
              :r="+item % 3 === 1 ? 28 : 40"
              :fill="prints[+item][2]"
            />
            <g :transform="'translate(0 ' + (prints[+item][4] - 100) + ')'" fill="currentColor">
              <path v-if="+item % 3 === 0" d="M-10 80 Q75 86 119 35 T220 14 V110 H-10Z" opacity=".45" />
              <path v-if="+item % 3 === 0" d="M-10 44 C85 47 89 115 210 44 V110 H-10Z" />
              <g v-else-if="+item % 3 === 1" fill="none" stroke="currentColor" stroke-width="5">
                <path
                  v-for="n in 11"
                  :key="n"
                  :transform="'translate(0 ' + n * 7 + ')'"
                  d="M-10 44 Q38 4 100 39 T210 34"
                />
              </g>
              <g v-else>
                <rect
                  v-for="n in 13"
                  :key="n"
                  :x="n * 17 - 29"
                  :y="58 - 36 * Math.sin(n * 0.46)"
                  width="13"
                  height="140"
                  transform="skewX(12)"
                />
              </g>
            </g>
          </svg>
          <figcaption>
            {{ prints[+item][0] }}
            <SgoButton
              size="small"
              type="text"
              :aria-label="'移除' + prints[+item][0]"
              @click="change(ids.filter((id) => id !== item))"
              ><template #icon><X /></template
            ></SgoButton>
          </figcaption>
        </figure>
      </template>
    </SgoMasonry>
  </div>
</template>
<style scoped>
.collection {
  width: 100%;
}
.actions,
figcaption {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.actions {
  margin-bottom: 16px;
}
.actions span[role] {
  margin-inline-start: auto;
  color: var(--sgo-color-text-secondary);
  font-variant-numeric: tabular-nums;
}
figure {
  margin: 0;
  background: var(--sgo-color-bg-container);
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--sgo-color-border-secondary);
}
figure > svg {
  display: block;
  width: 100%;
}
figcaption {
  padding: 8px 10px 8px 14px;
  justify-content: space-between;
  font-size: 14px;
}
</style>
```
