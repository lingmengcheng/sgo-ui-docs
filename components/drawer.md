# SgoDrawer · 0.1.0-alpha.5
从屏幕边缘展开详情或编辑区，保留列表上下文。
## 公开接口
```json
{
  "props": {
    "open": {
      "type": "boolean | undefined",
      "required": false,
      "description": "受控展开状态，优先于默认 v-model。"
    },
    "keyboard": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否允许 Esc 请求关闭，未指定时沿用 closeOnEscape。"
    },
    "mask": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否显示遮罩。隐藏遮罩时仍保留原生模态焦点约束。"
    },
    "forceRender": {
      "type": "boolean | undefined",
      "required": false,
      "description": "首次打开前挂载内容，便于提前初始化表单。"
    },
    "destroyOnHidden": {
      "type": "boolean | undefined",
      "required": false,
      "description": "关闭后释放内容，优先于 destroyOnClose。"
    },
    "title": {
      "type": "string | undefined",
      "required": false,
      "description": "弹层标题，未设置时建议提供 label 或 header 插槽。"
    },
    "label": {
      "type": "string | undefined",
      "required": false,
      "description": "供用户识别当前控件的名称。"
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
    "height": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "高度。数字按 px 处理，也可指定 CSS 长度。"
    },
    "closable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示关闭入口。"
    },
    "closeOnEscape": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许按 Escape 请求关闭。"
    },
    "closeOnClickModal": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许点击面板外的遮罩请求关闭。"
    },
    "destroyOnClose": {
      "type": "boolean | undefined",
      "required": false,
      "description": "关闭后卸载内容，重新打开时重建内部状态。"
    },
    "lockScroll": {
      "type": "boolean | undefined",
      "required": false,
      "description": "打开时锁定页面滚动，最后一个弹层关闭后恢复。"
    },
    "beforeClose": {
      "type": "((reason: OverlayReason) => boolean | Promise<boolean>) | undefined",
      "required": false,
      "description": "关闭前接收原因。返回 false 阻止关闭，异步等待期间阻止重复提交。"
    },
    "loading": {
      "type": "boolean | undefined",
      "required": false,
      "description": "等待操作完成期间暂停关闭并显示确认按钮加载状态。"
    },
    "footer": {
      "type": "boolean | undefined",
      "required": false,
      "description": "是否展示默认底部操作区，自定义 footer 插槽优先。"
    },
    "confirmText": {
      "type": "string | undefined",
      "required": false,
      "description": "确认按钮文字，默认取自语言包。"
    },
    "cancelText": {
      "type": "string | undefined",
      "required": false,
      "description": "取消按钮文字，默认取自语言包。"
    },
    "placement": {
      "type": "DrawerSide | undefined",
      "required": false,
      "description": "面板相对于触发位置的展开方向。"
    },
    "modelValue": {
      "type": "boolean | undefined",
      "required": false,
      "description": "控制抽屉显示。直接改为 false 不经过 beforeClose。"
    }
  },
  "events": [
    "cancel",
    "close",
    "close-error",
    "confirm",
    "open",
    "update:modelValue",
    "update:open"
  ],
  "slots": [
    "default",
    "footer",
    "header"
  ],
  "members": [
    "close"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "Overlay",
    "children": [
      {
        "tag": "template",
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
        "tag": "slot"
      },
      {
        "tag": "template",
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
## drawer/Assignment
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoDrawer, SgoForm, SgoFormItem, SgoTable, SgoTreeSelect } from 'sgo-ui'
const teams = ['设计组', '平台组'].map(value => ({ value, label: value }))
const rows = ref([{ id: 1, name: '组件文档', team: '设计组' }])
const visible = ref(false)
const draft = ref({ team: '设计组' })
const failed = ref(false)
const saving = ref(false)
function edit() {
  draft.value.team = rows.value[0]!.team
  failed.value = false
  visible.value = true
}
async function save(reason: string) {
  if (saving.value) return false
  if (reason !== 'confirm') return true
  saving.value = true
  await new Promise(resolve => setTimeout(resolve, 300))
  saving.value = false
  if (!failed.value) {
    failed.value = true
    return false
  }
  rows.value[0]!.team = draft.value.team
  return true
}
</script>
<template>
  <SgoTable caption="项目分配" :data="rows" :columns="[{prop:'name',label:'项目'},{prop:'team',label:'负责团队'}]" />
  <SgoButton @click="edit">分配团队</SgoButton>
  <SgoDrawer v-model:open="visible" destroy-on-hidden title="分配团队" footer confirm-text="保存" :before-close="save">
    <SgoForm :model="draft">
      <SgoFormItem label="负责团队" prop="team">
        <SgoTreeSelect v-model="draft.team" :options="teams" :disabled="saving" :searchable="false" />
      </SgoFormItem>
    </SgoForm>
    <p v-if="failed && !saving" role="alert">保存失败，请再次保存。</p>
  </SgoDrawer>
</template>
```
## drawer/DrawerBasic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDrawer, SgoButton } from 'sgo-ui'
const visible = ref(false)
</script>

<template>
  <SgoButton @click="visible = true">查看记录</SgoButton>
  <SgoDrawer v-model="visible" title="记录详情"> 记录编号 SG-2026-08<br />状态 · 进行中 </SgoDrawer>
</template>
```
## drawer/DrawerForm
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDrawer, SgoButton, SgoInput } from 'sgo-ui'
const visible = ref(false)
const saving = ref(false)
const saved = ref('设计组')
const draft = ref('')
const error = ref('')
async function check(reason: string) {
  if (reason !== 'confirm') return true
  const name = draft.value.trim()
  if (!name) {
    error.value = '请输入名称'
    return false
  }
  saving.value = true
  await new Promise((resolve) => setTimeout(resolve, 1000))
  saving.value = false
  saved.value = name
  return true
}
</script>

<template>
  <SgoButton
    @click="draft = saved; error = ''; visible = true"
    >修改名称</SgoButton
  >
  <output>{{ saved }}</output>
  <SgoDrawer v-model="visible" title="修改名称" footer confirm-text="保存" :before-close="check">
    <SgoInput
      v-model="draft"
      aria-label="名称"
      :error="error"
      :disabled="saving"
      width="100%"
      @input="error = ''"
    />
  </SgoDrawer>
</template>
```
## drawer/DrawerLong
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDrawer, SgoButton } from 'sgo-ui'

const visible = ref(false)
const channels = ['官网', '小程序', '门店', '展会']
const assets = ['主视觉', '横幅', '海报', '邀请函', '产品手册', '展示视频']
const files = channels.flatMap(channel => assets.map(asset => channel + ' · ' + asset))
</script>

<template>
  <SgoButton @click="visible = true">查看交付清单</SgoButton>
  <SgoDrawer v-model="visible" title="春季发布会 · 交付清单" :close-on-click-modal="false">
    <ol>
      <li v-for="file in files" :key="file">{{ file }}</li>
    </ol>
    <template #footer="{ close }">
      <span>共 {{ files.length }} 项</span>
      <SgoButton @click="close()">关闭清单</SgoButton>
    </template>
  </SgoDrawer>
</template>

<style scoped>
ol { margin: 0; padding-inline-start: 2rem }
li { padding: 12px 0; border-bottom: 1px solid var(--sgo-color-border-secondary) }
li::marker { color: var(--sgo-color-text-secondary) }
</style>
```
## drawer/DrawerSide
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDrawer, SgoButton } from 'sgo-ui'
import { computed } from 'vue'
const sides = ['left', 'right', 'top', 'bottom'] as const
const side = ref<(typeof sides)[number]>('left')
const horizontal = computed(() => side.value === 'left' || side.value === 'right')
const visible = ref(false)
</script>

<template>
  <SgoButton
    v-for="s in sides"
    :key="s"
    @click="side = s; visible = true"
    >{{ s }}</SgoButton
  >
  <SgoDrawer
    v-model="visible"
    :placement="side"
    title="显示方向"
    :width="horizontal ? '22rem' : '100%'"
    :height="horizontal ? '100%' : '40%'"
  >
    当前方向 {{ side }}
  </SgoDrawer>
</template>
```
