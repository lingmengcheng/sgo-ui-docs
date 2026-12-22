# SgoEmpty · 0.1.0-alpha.5
说明查询成功但没有数据的状态，加载失败需提供错误反馈。
## 公开接口
```json
{
  "props": {
    "title": {
      "type": "string | undefined",
      "required": false,
      "description": "标题可选。仅展示标题时传入 description=\"\"。"
    },
    "direction": {
      "type": "\"horizontal\" | \"vertical\" | undefined",
      "required": false,
      "description": "默认纵向居中，横向布局将图标放在文案起始侧，适合紧凑的消息区。"
    },
    "description": {
      "type": "string | undefined",
      "required": false,
      "description": "标题下方的补充说明。"
    },
    "image": {
      "type": "string | false | undefined",
      "required": false,
      "description": "自定义插图地址，传 false 隐藏插图。"
    },
    "imageAlt": {
      "type": "string | undefined",
      "required": false,
      "description": "插图的替代文字。纯装饰图片保持为空，避免重复朗读标题。"
    },
    "imageSize": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "空状态插图的展示宽度。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    }
  },
  "events": [
    "image-error"
  ],
  "slots": [
    "default",
    "description",
    "image",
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
    "tag": "div",
    "class": "sgo-empty",
    "children": [
      {
        "tag": "div",
        "class": "art",
        "condition": "image !== false",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "image",
            "children": [
              {
                "tag": "img",
                "condition": "image && !failed",
                "conditional": true
              },
              {
                "tag": "svg",
                "aria-hidden": "true",
                "conditional": true,
                "children": [
                  {
                    "tag": "g",
                    "children": [
                      {
                        "tag": "ellipse"
                      },
                      {
                        "tag": "g",
                        "children": [
                          {
                            "tag": "path"
                          },
                          {
                            "tag": "path"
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
        "class": "copy",
        "children": [
          {
            "tag": "strong",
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
            "class": "description",
            "condition": "description !== '' || $slots.description",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "description"
              }
            ]
          },
          {
            "tag": "div",
            "class": "actions",
            "condition": "$slots.default",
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
## empty/EmptyBasic
```vue
<script setup lang="ts">
import { SgoEmpty } from 'sgo-ui'
</script>

<template>
  <div class="list"><SgoEmpty /></div>
</template>
<style scoped>
.list {
  width: 100%;
  background: var(--sgo-color-bg-container);
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  padding-block: 1rem;
}
</style>
```
## empty/EmptyCustom
```vue
<script setup lang="ts">
import { Bookmark } from '@lucide/vue'
import { SgoEmpty } from 'sgo-ui'
</script>
<template>
  <SgoEmpty
    direction="horizontal"
    class="bookmarks"
    title="还没有收藏"
    description="收藏的文档会显示在这里。"
  >
    <template #image><Bookmark aria-hidden="true" :stroke-width="1.6" color="var(--sgo-color-primary)" /></template>
  </SgoEmpty>
</template>
<style scoped>
.bookmarks {
  padding: 1rem;
  background: var(--sgo-color-bg-container);
  border-inline-start: 3px solid var(--sgo-color-primary);
  border-radius: var(--sgo-border-radius);
}
</style>
```
## empty/EmptyFilter
```vue
<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, SearchX } from '@lucide/vue'
import { SgoEmpty, SgoInput } from 'sgo-ui'
const query = ref('报表')
const projects = ['设计规范', '开发手册', '产品路线图']
const results = computed(() => projects.filter((name) => name.includes(query.value.trim())))
</script>
<template>
  <section class="search">
    <SgoInput v-model="query" width="100%" aria-label="搜索项目" placeholder="搜索项目">
      <template #prefix><Search aria-hidden="true" /></template>
    </SgoInput>
    <div aria-live="polite" class="results">
      <SgoEmpty v-if="!results.length" title="未找到匹配项目" description="试试“设计”或“开发”。">
        <template #image><SearchX aria-hidden="true" /></template>
      </SgoEmpty>
      <ul v-else>
        <li v-for="name in results" :key="name">{{ name }}</li>
      </ul>
    </div>
  </section>
</template>
<style scoped>
.search {
  width: 100%;
  box-sizing: border-box;
  padding: 1rem;
  background: var(--sgo-color-bg-container);
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  min-width: 0;
}
.results {
  min-height: 8.5rem;
  margin-top: 0.75rem;
  border-top: 1px solid var(--sgo-color-border);
  display: grid;
  align-items: center;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.875rem;
}
li {
  padding: 0.625rem;
  border-bottom: 1px solid var(--sgo-color-border);
}
</style>
```
## empty/EmptyPlain
```vue
<script setup lang="ts">
import { SgoEmpty } from 'sgo-ui'
</script>

<template>
  <table aria-label="最近导出">
    <thead>
      <tr>
        <th>文件名</th>
        <th>导出时间</th>
        <th>状态</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td colspan="3"><SgoEmpty :image="false" description="暂无导出记录" /></td>
      </tr>
    </tbody>
  </table>
</template>
<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
  table-layout: fixed;
}
th {
  font-weight: 500;
  text-align: start;
  padding: 0.65rem 0.5rem;
  background: var(--sgo-color-bg-container);
}
td {
  border-block: 1px solid var(--sgo-color-border);
}
</style>
```
## empty/EmptySizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoEmpty, type SgoSize } from 'sgo-ui'
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>
<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="空状态尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="panel"><SgoEmpty :size="size" title="暂无通知" description="有新消息时会显示在这里。" /></div>
  </div>
</template>
<style scoped>
.size-demo {
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  justify-items: start;
  display: grid;
  gap: 1rem;
}
.panel {
  display: grid;
  align-items: center;
  width: 100%;
  min-height: 10.5rem;
  box-sizing: border-box;
  background: var(--sgo-color-bg-container);
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
}
</style>
```
