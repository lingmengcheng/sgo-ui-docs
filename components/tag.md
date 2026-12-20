# SgoTag · 0.1.0-alpha.5
标识对象状态或已选条件，颜色应配合文字。
## 公开接口
```json
{
  "props": {
    "status": {
      "type": "SgoStatus | undefined",
      "required": false,
      "description": "使用主题提供的语义色。"
    },
    "variant": {
      "type": "\"outlined\" | \"filled\" | \"solid\" | undefined",
      "required": false,
      "description": "外观样式，可与语义色独立组合。"
    },
    "color": {
      "type": "string | undefined",
      "required": false,
      "description": "自定义 CSS 颜色，优先于语义色。"
    },
    "textColor": {
      "type": "string | undefined",
      "required": false,
      "description": "自定义前景色。使用透明背景或 CSS 变量时需检查对比度。"
    },
    "bordered": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否绘制边框，关闭后仍保留原有尺寸。"
    },
    "maxWidth": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "限制标签总宽度，数字按像素处理，也可使用百分比、rem 等长度。"
    },
    "round": {
      "type": "boolean | undefined",
      "required": false,
      "description": "使用胶囊形圆角。"
    },
    "closable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示关闭入口。"
    },
    "closeLabel": {
      "type": "string | undefined",
      "required": false,
      "description": "关闭按钮的无障碍名称。"
    },
    "checkable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许点击切换选中状态，搭配 v-model:checked。"
    },
    "href": {
      "type": "string | undefined",
      "required": false,
      "description": "标签正文跳转地址。可选标签优先切换状态，关闭按钮独立。"
    },
    "target": {
      "type": "string | undefined",
      "required": false,
      "description": "链接打开目标，禁用时忽略。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止操作，省略时继承上层禁用状态。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "显式设置标签尺寸。省略时保持常规高度，避免全局字段尺寸改变表格行高。"
    },
    "checked": {
      "type": "boolean | undefined",
      "required": false,
      "description": "可选择标签的选中状态，与关闭操作独立。"
    }
  },
  "events": [
    "change",
    "close",
    "update:checked"
  ],
  "slots": [
    "icon",
    "default",
    "close-icon"
  ],
  "members": []
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "span",
    "class": "sgo-tag",
    "children": [
      {
        "tag": "component",
        "bindings": {
          "aria-disabled": "href && control.disabled ? true : undefined",
          "disabled": "checkable && control.disabled",
          "aria-pressed": "checkable ? checked : undefined"
        },
        "is": "checkable ? 'button' : href ? 'a' : 'span'",
        "children": [
          {
            "tag": "span",
            "class": "icon",
            "aria-hidden": "true",
            "condition": "$slots.icon || checkable",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "icon"
              },
              {
                "tag": "Check",
                "condition": "checkable && checked && !$slots.icon",
                "conditional": true
              },
              {
                "tag": "span",
                "class": "marker",
                "condition": "checkable && !$slots.icon",
                "conditional": true
              }
            ]
          },
          {
            "tag": "Check",
            "aria-hidden": "true",
            "condition": "$slots.icon && checkable && checked",
            "conditional": true
          },
          {
            "tag": "span",
            "class": "label",
            "children": [
              {
                "tag": "slot"
              }
            ]
          }
        ]
      },
      {
        "tag": "button",
        "class": "close",
        "bindings": {
          "disabled": "control.disabled",
          "aria-label": "closeLabel || locale.close || zhCN.close"
        },
        "condition": "closable",
        "conditional": true,
        "children": [
          {
            "tag": "span",
            "class": "icon",
            "aria-hidden": "true",
            "children": [
              {
                "tag": "slot",
                "name": "close-icon",
                "children": [
                  {
                    "tag": "X"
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
## tag/TagBasic
```vue
<script setup lang="ts">
import { SgoTag } from 'sgo-ui'
</script>

<template>
  <SgoTag href="https://vuejs.org/" target="_blank">Vue 文档 ↗</SgoTag>
  <SgoTag>草稿</SgoTag>
  <SgoTag status="primary">进行中</SgoTag>
  <SgoTag status="success">已发布</SgoTag>
  <SgoTag status="warning">待确认</SgoTag>
  <SgoTag status="danger">已拒绝</SgoTag>
  <SgoTag status="info">已归档</SgoTag>
</template>
```
## tag/TagCustom
```vue
<script setup lang="ts">
import { GitBranch, ShieldCheck } from '@lucide/vue'
import { SgoTag } from 'sgo-ui'
const branch = 'feature/2026-accessibility-improvements'
</script>
<template>
  <SgoTag color="#6353bc" variant="solid"
    ><template #icon><ShieldCheck /></template>已验证</SgoTag
  >
  <SgoTag max-width="12rem" :title="branch"
    ><template #icon><GitBranch /></template>{{ branch }}</SgoTag
  >
</template>
```
## tag/TagLook
```vue
<script setup lang="ts">
import { SgoTag } from 'sgo-ui'
</script>

<template>
  <SgoTag status="primary">柔和</SgoTag>
  <SgoTag status="primary" variant="outlined">描边</SgoTag>
  <SgoTag status="primary" variant="solid">实心</SgoTag>
  <SgoTag status="primary" :bordered="false">无边框</SgoTag>
  <SgoTag status="primary" round>胶囊</SgoTag>
</template>
```
## tag/TagPick
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTag } from 'sgo-ui'
const filters = ref([
  { name: '设计', checked: true },
  { name: '研发', checked: false },
  { name: '测试', checked: true },
])
</script>
<template>
  <SgoTag v-for="item in filters" :key="item.name" v-model:checked="item.checked" checkable>{{
    item.name
  }}</SgoTag>
  <SgoTag checkable disabled>已归档</SgoTag>
  <output aria-live="polite"
    >显示范围：{{
      filters
        .filter((item) => item.checked)
        .map((item) => item.name)
        .join('、') || '全部'
    }}</output
  >
</template>
<style scoped>
output {
  flex-basis: 100%;
  color: var(--sgo-color-text-secondary);
  font-size: 0.875rem;
}
</style>
```
## tag/TagRemove
```vue
<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus, CircleX } from '@lucide/vue'
import { SgoButton, SgoInput, SgoTag } from 'sgo-ui'
const tags = ref(['设计', '前端', '测试'])
const draft = ref('')
const duplicate = computed(() => tags.value.includes(draft.value.trim()))
function add() {
  const name = draft.value.trim()
  if (!name || duplicate.value) return
  tags.value.push(name)
  draft.value = ''
}
</script>
<template>
  <SgoTag
    v-for="item in tags"
    :key="item"
    closable
    max-width="12rem"
    :title="item"
    :close-label="'移除' + item"
    @close="tags = tags.filter((t) => t !== item)"
    >{{ item }}<template #close-icon><CircleX /></template
  ></SgoTag>
  <form @submit.prevent="add">
    <SgoInput v-model="draft" width="100%" aria-label="标签名称" placeholder="输入标签名称" />
    <SgoButton html-type="submit" :disabled="!draft.trim() || duplicate"
      ><Plus aria-hidden="true" width="1em" />添加</SgoButton
    >
  </form>
  <small v-if="duplicate" role="status">该标签已存在</small>
</template>
<style scoped>
form {
  flex-basis: 100%;
  display: grid;
  grid-template-columns: minmax(0, 14rem) auto;
  justify-content: start;
  gap: 0.5rem;
  min-width: 0;
}
small {
  color: var(--sgo-color-text-secondary);
}
</style>
```
## tag/TagSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoTag, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoTag :size="size">项目</SgoTag>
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
