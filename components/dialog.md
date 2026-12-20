# SgoDialog · 0.1.0-alpha.5
在当前任务上方显示自定义内容或表单，简单确认用 SgoMessageBox。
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
    "modelValue": {
      "type": "boolean | undefined",
      "required": false,
      "description": "控制对话框显示。直接改为 false 不经过 beforeClose。"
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
    "header",
    "default",
    "footer"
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
## dialog/DialogBasic
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDialog, SgoButton } from 'sgo-ui'
const visible = ref(false)
const published = ref(false)
</script>

<template>
  <SgoButton @click="visible = true">发布</SgoButton>
  <SgoDialog v-model:open="visible" destroy-on-hidden title="确认发布" confirm-text="发布" @confirm="published = true">
    发布后所有成员都能看到这篇文章。
  </SgoDialog>
  <output>{{ published ? '已发布' : '草稿' }}</output>
</template>
```
## dialog/DialogForm
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDialog, SgoButton, SgoInput } from 'sgo-ui'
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
  <SgoDialog v-model="visible" title="修改名称" footer confirm-text="保存" :before-close="check">
    <SgoInput
      v-model="draft"
      aria-label="名称"
      :error="error"
      :disabled="saving"
      width="100%"
      @input="error = ''"
    />
  </SgoDialog>
</template>
```
## dialog/DialogLong
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoDialog, SgoButton } from 'sgo-ui'
const visible = ref(false)
</script>

<template>
  <SgoButton @click="visible = true">查看说明</SgoButton>
  <SgoDialog v-model="visible" title="使用说明" :close-on-click-modal="false">
    <p v-for="n in 40" :key="n">第 {{ n }} 条 · 内容仅限团队内部使用。</p>
    <template #footer="{ close }"
      ><SgoButton variant="outlined" color="primary" @click="close('confirm')">我知道了</SgoButton></template
    >
  </SgoDialog>
</template>
```
## dialog/DialogNested
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoDialog, SgoInput } from 'sgo-ui'

const editing = ref(false)
const confirming = ref(false)
const defaultName = '我的项目'
const name = ref('设计规范')
const draft = ref(name.value)

function edit() {
  draft.value = name.value
  editing.value = true
}
</script>

<template>
  <SgoButton @click="edit">编辑项目名称</SgoButton>
  <SgoDialog v-model="editing" title="编辑项目名称" confirm-text="保存" @confirm="name = draft">
    <SgoInput v-model="draft" aria-label="项目名称" />
    <SgoButton variant="text" @click="confirming = true">恢复默认名称</SgoButton>
    <SgoDialog
      v-model="confirming"
      title="恢复默认名称？"
      width="22rem"
      confirm-text="恢复"
      @confirm="draft = defaultName"
    >
      当前输入将替换为“{{ defaultName }}”。保存后生效。
    </SgoDialog>
  </SgoDialog>
</template>
```
