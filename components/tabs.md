# SgoTabs · 0.1.0-alpha.5
在同级内容面板之间切换，流程进度用 SgoSteps。
## 公开接口
```json
{
  "props": {
    "items": {
      "type": "readonly TabItem[]",
      "required": true,
      "description": "按展示顺序提供的数据列表。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "控制尺寸，未指定时继承 ConfigProvider。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "禁止操作，省略时继承上层禁用状态。"
    },
    "label": {
      "type": "string | undefined",
      "required": false,
      "description": "供用户识别当前控件的名称。"
    },
    "closable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示关闭入口。"
    },
    "bordered": {
      "type": "boolean | undefined",
      "required": false,
      "description": "绘制容器边框。"
    },
    "stretch": {
      "type": "boolean | undefined",
      "required": false,
      "description": "让标签均分剩余空间。"
    },
    "variant": {
      "type": "\"line\" | \"card\" | undefined",
      "required": false,
      "description": "选择标签栏的视觉样式。"
    },
    "position": {
      "type": "\"top\" | \"bottom\" | \"right\" | \"left\" | undefined",
      "required": false,
      "description": "设置组件所在的边缘位置。"
    },
    "tabPlacement": {
      "type": "\"top\" | \"bottom\" | \"right\" | \"start\" | \"end\" | \"left\" | undefined",
      "required": false,
      "description": "标签栏所在边缘，优先于 position。"
    },
    "centered": {
      "type": "boolean | undefined",
      "required": false,
      "description": "空间充足时居中排列，溢出时仍能滚动到第一项。"
    },
    "destroyOnHidden": {
      "type": "boolean | undefined",
      "required": false,
      "description": "隐藏后销毁内容，优先于 destroyOnHide。"
    },
    "lazy": {
      "type": "boolean | undefined",
      "required": false,
      "description": "首次激活后才挂载面板内容。"
    },
    "destroyOnHide": {
      "type": "boolean | undefined",
      "required": false,
      "description": "隐藏时卸载面板，重新进入将重建内部状态。"
    },
    "beforeChange": {
      "type": "((next: string | number, current: string | number | undefined) => boolean | Promise<boolean>) | undefined",
      "required": false,
      "description": "切换前进行同步或异步校验，返回 false 时停留在原标签。"
    },
    "modelValue": {
      "type": "string | number | undefined",
      "required": false,
      "description": "当前激活项的 value，标签重排时应保持键稳定。"
    }
  },
  "events": [
    "change",
    "change-error",
    "remove",
    "update:modelValue"
  ],
  "slots": [
    "left",
    "label",
    "right",
    "extra",
    "default"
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
    "class": "sgo-tabs",
    "children": [
      {
        "tag": "div",
        "class": "bar",
        "children": [
          {
            "tag": "div",
            "class": "actions leading",
            "condition": "$slots.left",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "left"
              }
            ]
          },
          {
            "tag": "div",
            "role": "tablist",
            "bindings": {
              "aria-label": "label || locale.navigation?.tabs || zhCN.navigation!.tabs",
              "aria-orientation": "side ? 'vertical' : 'horizontal'"
            },
            "children": [
              {
                "tag": "div",
                "role": "presentation",
                "children": [
                  {
                    "tag": "button",
                    "role": "tab",
                    "bindings": {
                      "aria-label": "tab.label",
                      "disabled": "tab.disabled || control.disabled",
                      "tabindex": "selected === tab ? 0 : -1",
                      "aria-selected": "selected === tab",
                      "aria-controls": "id + '-panel-' + i"
                    },
                    "children": [
                      {
                        "tag": "slot",
                        "name": "label"
                      }
                    ]
                  },
                  {
                    "tag": "button",
                    "class": "close",
                    "bindings": {
                      "disabled": "tab.disabled || control.disabled",
                      "aria-label": "(locale.close ?? zhCN.close) + ' ' + tab.label"
                    },
                    "condition": "tab.closable ?? closable",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "X",
                        "aria-hidden": "true"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "tag": "div",
            "class": "actions trailing",
            "condition": "$slots.right || $slots.extra",
            "conditional": true,
            "children": [
              {
                "tag": "slot",
                "name": "right",
                "children": [
                  {
                    "tag": "slot",
                    "name": "extra"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "tag": "div",
        "class": "panels",
        "children": [
          {
            "tag": "div",
            "role": "tabpanel",
            "tabindex": "0",
            "bindings": {
              "aria-labelledby": "id + '-tab-' + i"
            },
            "children": [
              {
                "tag": "slot",
                "condition": "selected === tab || (!(destroyOnHidden ?? destroyOnHide) && (!lazy || visited.has(tab.value)))",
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
## tabs/Placement
```vue
<script setup lang="ts">
import { SgoTabs } from 'sgo-ui'
const items = [
  { value: 'week', label: '近一周', content: '订单 128 笔' },
  { value: 'month', label: '近一月', content: '订单 546 笔' },
]
</script>
<template>
  <SgoTabs :items="items" tab-placement="bottom" centered />
  <SgoTabs :items="items" tab-placement="end" />
</template>
```
## tabs/TabsActions
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Plus, RotateCcw } from '@lucide/vue'
import { SgoButton, SgoTabs } from 'sgo-ui'

const initial = () => Array.from({length: 8}, (_,i) => ({value:i+1,label:'草稿 '+(i+1)}))
const items = ref(initial())
const active = ref(1)
let last = items.value.length
function add() {
  items.value.push({ value: ++last, label: '草稿 ' + last })
  active.value = last
}
function remove(key: string | number) {
  items.value = items.value.filter(item => item.value !== key)
}
function reset() {
  items.value = initial()
  active.value = 1
  last = items.value.length
}
</script>

<template>
  <SgoTabs v-model="active" :items="items" variant="card" :closable="items.length > 1" @remove="remove">
    <template #left>
      <SgoButton variant="text" @click="add"><Plus :size="16" />新建</SgoButton>
    </template>
    <template #right>
      <SgoButton variant="text" @click="reset"><RotateCcw :size="16" />恢复</SgoButton>
    </template>
    <template #default="{item}">{{ item.label }} · 暂无内容</template>
  </SgoTabs>
</template>
```
## tabs/TabsBasic
```vue
<script setup lang="ts">
import { SgoTabs } from 'sgo-ui'
const items = [
  { value: 'all', label: '全部', content: '共有 18 条记录' },
  { value: 'draft', label: '草稿', content: '3 条待发布' },
  { value: 'done', label: '已发布', content: '15 条已发布' },
]
</script>

<template>
  <SgoTabs :items="items" />
</template>
```
## tabs/TabsCard
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, SgoTabs } from 'sgo-ui'
const bordered = ref(true)
const items = [
  { value: 'all', label: '全部', content: '共有 18 条记录' },
  { value: 'draft', label: '草稿', content: '3 条待发布' },
  { value: 'done', label: '已发布', content: '15 条已发布' },
]
</script>

<template>
  <SgoSwitch v-model="bordered">显示外框</SgoSwitch>
  <SgoTabs :items="items" variant="card" :bordered="bordered" />
</template>
```
## tabs/TabsGuard
```vue
<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { SgoTabs, SgoDialog, SgoInput, SgoButton } from 'sgo-ui'
const items = [
  { value: 'edit', label: '编辑资料' },
  { value: 'preview', label: '预览' },
]
const saved = ref('设计组')
const draft = ref(saved.value)
const dirty = computed(() => draft.value !== saved.value)
const visible = ref(false)
let resolve: ((allowed: boolean) => void) | undefined
function check() {
  if (!dirty.value) return true
  return new Promise<boolean>(done => {
    resolve?.(false)
    resolve = done
    visible.value = true
  })
}
function decide(action: 'stay' | 'discard' | 'save') {
  if (action === 'save') saved.value = draft.value
  if (action === 'discard') draft.value = saved.value
  visible.value = false
  resolve?.(action !== 'stay')
  resolve = undefined
}
onBeforeUnmount(() => resolve?.(false))
</script>

<template>
  <SgoTabs :items="items" :before-change="check">
    <template #default="{item}">
      <div v-if="item.value==='edit'" class="editor">
        <SgoInput v-model="draft" aria-label="团队名称" width="16rem" />
        <span role="status">{{dirty?'有未保存的修改':'已保存'}}</span>
      </div>
      <span v-else>团队名称 · {{ saved || '未填写' }}</span>
    </template>
  </SgoTabs>
  <SgoDialog v-model="visible" title="有未保存的修改" @close="decide('stay')">
    切换到预览前，要保存对团队名称的修改吗？
    <template #footer>
      <SgoButton @click="decide('stay')">继续编辑</SgoButton>
      <SgoButton variant="text" color="danger" @click="decide('discard')">放弃修改</SgoButton>
      <SgoButton color="primary" variant="solid" @click="decide('save')">保存并切换</SgoButton>
    </template>
  </SgoDialog>
</template>
<style scoped>
.editor{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem;color:var(--sgo-color-text-secondary)}
</style>
```
## tabs/TabsKeep
```vue
<script setup lang="ts">
import { SgoTabs, SgoInput } from 'sgo-ui'

const items=[
  {value:1,label:'资料',content:'团队资料'},
  {value:2,label:'权限',content:'成员权限'},
  {value:3,label:'通知',content:'通知设置'}
]
</script>
<template>
  <SgoTabs v-for="destroy in [false,true]" :key="String(destroy)" :items="items" lazy :destroy-on-hidden="destroy">
    <template #default="{item}">
      <label>{{destroy?'离开时销毁':'保留草稿'}} · {{item.label}}
        <SgoInput width="100%" :aria-label="item.label" :placeholder="item.label" />
      </label>
    </template>
  </SgoTabs>
</template>
```
## tabs/TabsSide
```vue
<script setup lang="ts">
import { SgoTabs } from 'sgo-ui'
const items = [
  { value: 'all', label: '全部', content: '共有 18 条记录' },
  { value: 'draft', label: '草稿', content: '3 条待发布' },
  { value: 'done', label: '已发布', content: '15 条已发布' },
]
</script>

<template>
  <SgoTabs :items="items" position="left" lazy>
    <template #default="{ item }"
      ><strong>{{ item.label }}</strong
      ><br />{{ item.content }}</template
    >
  </SgoTabs>
</template>
```
## tabs/TabsSizes
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoTabs, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoTabs :size="size" :items="[{value:1,label:'资料',content:'团队资料'},{value:2,label:'权限',content:'成员权限'},{value:3,label:'通知',content:'通知设置'}]"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
```
## tabs/TabsStretch
```vue
<script setup lang="ts">
import { SgoTabs } from 'sgo-ui'

const items=[
  {value:1,label:'资料',content:'团队资料'},
  {value:2,label:'权限',content:'成员权限',disabled:true},
  {value:3,label:'通知',content:'通知设置'}
]
</script>
<template>
  <SgoTabs :items="items" stretch/>
</template>
```
