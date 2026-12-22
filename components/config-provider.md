# SgoConfigProvider · 0.1.0-alpha.5
为子树提供主题、语言与控件尺寸，局部配置优先。
## 公开接口
```json
{
  "props": {
    "icons": {
      "type": "Readonly<Record<string, Component>> | undefined",
      "required": false,
      "description": "供子组件按名称引用的图标。同名覆盖，其他名称沿用外层配置。"
    },
    "locale": {
      "type": "SgoLocale | undefined",
      "required": false,
      "description": "仅切换组件内置文案，未指定时继承上层语言包。"
    },
    "variant": {
      "type": "SgoFieldVariant | undefined",
      "required": false,
      "description": "输入外观，省略时继承提供器，默认 outlined。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "子组件显式传入的尺寸优先。"
    },
    "disabled": {
      "type": "boolean | undefined",
      "required": false,
      "description": "省略时继承，显式 false 可解除上层禁用。"
    },
    "compact": {
      "type": "boolean | undefined",
      "required": false,
      "description": "紧凑布局适合密集工具栏，可与明暗主题组合。省略时继承，false 恢复常规密度。"
    },
    "loading": {
      "type": "LoadingConfig | undefined",
      "required": false,
      "description": "子组件默认加载图形和延迟，嵌套时按字段继承。"
    },
    "button": {
      "type": "{ autoInsertSpace?: boolean | undefined; } | undefined",
      "required": false,
      "description": "双汉字按钮默认增加字距，可在单个按钮上覆盖。"
    },
    "theme": {
      "type": "\"light\" | \"dark\" | undefined",
      "required": false,
      "description": "在当前容器切换主题，嵌套时可单独覆盖。"
    },
    "primary": {
      "type": "string | undefined",
      "required": false,
      "description": "优先于 colors.primary，十六进制实心背景自动选择黑白前景。"
    },
    "colors": {
      "type": "Partial<Record<SgoColorName, string>> | undefined",
      "required": false,
      "description": "按语义覆盖颜色，未配置的变量沿用当前主题。"
    },
    "tokens": {
      "type": "Partial<Record<`--sgo-${string}`, string>> | undefined",
      "required": false,
      "description": "覆盖当前子树的 SGO CSS 变量，键名包含 --sgo- 前缀。同名变量优先于主题属性。"
    },
    "radius": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "数字按 px 处理，字符串支持 CSS 长度。"
    },
    "fontFamily": {
      "type": "string | undefined",
      "required": false,
      "description": "字体栈，字体资源由应用提供。"
    }
  },
  "events": [],
  "slots": [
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
    "class": "sgo-provider",
    "children": [
      {
        "tag": "slot"
      }
    ]
  }
]
```
## provider/Compact
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoConfigProvider, SgoInput, SgoSwitch } from 'sgo-ui'

const compact = ref(false)
const query = ref('')
</script>

<template>
  <SgoSwitch v-model="compact">紧凑主题</SgoSwitch>
  <SgoConfigProvider class="toolbar" :compact="compact" size="medium">
    <SgoInput v-model="query" aria-label="项目名称" placeholder="项目名称" width="9rem" />
    <SgoButton @click="query = ''">清空</SgoButton>
  </SgoConfigProvider>
</template>

<style scoped>
.toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: var(--sgo-spacing-md); width: 100% }
</style>
```
## provider/Fields
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoConfigProvider, SgoDatePicker, SgoInput, SgoInputNumber, SgoSelect, SgoSegmented, type SgoFieldVariant } from 'sgo-ui'
const variant = ref<SgoFieldVariant>('filled')
const options = [
  { value: 'outlined', label: '描边' }, { value: 'filled', label: '填充' },
  { value: 'underlined', label: '下划线' }, { value: 'borderless', label: '无边框' },
]
</script>
<template>
  <SgoSegmented v-model="variant" :options="options" aria-label="字段外观" />
  <SgoConfigProvider :variant="variant" class="fields">
    <SgoInput placeholder="项目名称" aria-label="项目名称" />
    <SgoSelect :options="['设计组','研发组']" placeholder="团队" aria-label="团队" />
    <SgoDatePicker placeholder="截止日期" aria-label="截止日期" />
    <SgoInputNumber :default-value="3" aria-label="人数" />
    <SgoInput variant="outlined" placeholder="始终描边" aria-label="始终描边" />
  </SgoConfigProvider>
</template>
<style scoped>
.fields{display:flex;gap:var(--sgo-spacing-lg);flex-wrap:wrap;width:100%}
</style>
```
## provider/Locale
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoConfigProvider, SgoDatePicker, SgoEmpty, SgoRadioGroup, SgoRadio, enUS, zhCN } from 'sgo-ui'
const english = ref(false)
</script>
<template>
  <div class="languages">
    <SgoRadioGroup v-model="english" variant="button" button-style="solid" size="medium" aria-label="示例语言">
      <SgoRadio v-for="lang in [false, true]" :key="String(lang)" :value="lang">{{ lang ? 'English' : '中文' }}</SgoRadio>
    </SgoRadioGroup>
    <SgoConfigProvider :locale="english ? enUS : zhCN" class="sample">
      <SgoDatePicker aria-label="筛选日期" width="100%" />
      <SgoEmpty />
    </SgoConfigProvider>
  </div>
</template>
<style scoped>
.languages {
  display: grid;
  justify-items: start;
  gap: 1rem;
  width: 100%;
  grid-template-columns: minmax(0, 1fr);
}
.sample {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  width: min(100%, 26rem);
  padding: 1rem;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
}
</style>
```
## provider/Nested
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoConfigProvider, SgoInput, SgoButton } from 'sgo-ui'
const locked = ref(true)
const name = ref('季度计划')
</script>
<template>
  <SgoConfigProvider :disabled="locked" class="nested">
    <SgoInput v-model="name" width="12rem" aria-label="计划名称" />
    <SgoConfigProvider :disabled="false">
      <SgoButton color="primary" variant="solid" @click="locked = !locked">{{
        locked ? '允许编辑' : '锁定编辑'
      }}</SgoButton>
    </SgoConfigProvider>
  </SgoConfigProvider>
</template>
<style scoped>
.nested {
  box-sizing: border-box;
  padding: 1rem;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  align-items: center;
  max-width: 100%;
}
</style>
```
## provider/Palette
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoButton, SgoConfigProvider, SgoSwitch, SgoProgress } from 'sgo-ui'
const index = ref(0)
const active = ref(true)
const automatic = ref(true)
const palettes = [
  { primary: '#4454b9', success: '#14836c' },
  { primary: '#7b4299', success: '#3f729d' },
]
</script>

<template>
  <div class="scheme">
    <SgoRadioGroup v-model="index" variant="button" button-style="solid" size="medium" aria-label="配色方案">
      <SgoRadio v-for="(name, i) in ['靛蓝', '紫色']" :key="String(i)" :value="i">{{ name }}</SgoRadio>
    </SgoRadioGroup>
    <SgoConfigProvider :colors="palettes[index]" class="palette">
      <SgoButton color="primary" variant="solid" @click="active = !active">{{ active ? '重新同步' : '完成同步' }}</SgoButton>
      <SgoSwitch v-model="automatic">自动同步</SgoSwitch>
      <SgoProgress
        width="9rem"
        :status="active ? 'success' : undefined"
        :percentage="active ? 100 : 60"
        aria-label="同步进度"
      />
    </SgoConfigProvider>
  </div>
</template>
<style scoped>
.scheme {
  display: grid;
  gap: 1rem;
  justify-items: start;
  max-width: 100%;
}
.palette {
  box-sizing: border-box;
  padding: 1rem;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
  max-width: 100%;
}
</style>
```
## provider/Scope
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoButton, SgoConfigProvider, SgoInput, type SgoSize } from 'sgo-ui'

const size = ref<SgoSize>('medium')
const keyword = ref('')
const query = ref('')
function reset() {
  keyword.value = ''
  query.value = ''
}
const sizes = { small: '小号', medium: '中号', large: '大号' }
</script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoConfigProvider :size="size" class="scope">
        <SgoInput v-model="keyword" aria-label="搜索文档" placeholder="搜索文档" width="12rem" clearable />
        <SgoButton color="primary" variant="solid" @click="query = keyword.trim() || '全部文档'">搜索</SgoButton>
        <SgoButton size="small" @click="reset">重置</SgoButton>
      </SgoConfigProvider>
      <output v-if="query">搜索词 · {{ query }}</output>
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
  width: 100%;
  display: grid;
  gap: 0.75rem;
}
.scope {
  box-sizing: border-box;
  padding: 1rem;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  width: 100%;
  min-height: 2.5rem;
}
</style>
```
## provider/Swatches
```vue
<script setup lang="ts">
import { SgoConfigProvider } from 'sgo-ui'
const themes = ['light', 'dark'] as const
const labels = { primary: '处理中', success: '已完成', warning: '待核对', danger: '失败', info: '已归档' }
</script>
<template>
  <div class="swatches">
    <SgoConfigProvider v-for="theme in themes" :key="theme" :theme="theme">
      <div v-for="(label, key) in labels" :key="key" class="sample">
        <i :style="{ background: 'var(--sgo-color-' + key + ')' }" />
        <code>{{ key }}</code>
        <span :style="{ background: 'var(--sgo-color-' + key + '-bg)', color: 'var(--sgo-color-' + key + '-text)' }">{{ label }}</span>
      </div>
    </SgoConfigProvider>
  </div>
</template>
<style scoped>
.swatches { width:100%; display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr)); gap:1rem }
.sample { display:flex; gap:.75rem; align-items:center; padding:.5rem .75rem; background:var(--sgo-color-bg-container) }
.sample i { width:1rem; height:1rem; border-radius:50% }
.sample span { margin-inline-start:auto; padding:.25rem .5rem; border-radius:var(--sgo-border-radius) }
</style>
```
## provider/Theme
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoConfigProvider, SgoSwitch, SgoButton, SgoInput } from 'sgo-ui'
const themes = ['light', 'dark'] as const
const name = ref('设计系统')
const enabled = ref(true)
function reset() {
  name.value = '设计系统'
  enabled.value = true
}
</script>
<template>
  <div class="themes">
    <SgoConfigProvider v-for="mode in themes" :key="mode" :theme="mode" class="example">
      <strong>{{ mode === 'light' ? '浅色' : '深色' }}</strong>
      <SgoInput v-model="name" width="100%" aria-label="项目名称" />
      <div class="actions">
        <SgoSwitch v-model="enabled">同步</SgoSwitch>
        <SgoButton color="primary" variant="solid" @click="reset">恢复默认</SgoButton>
      </div>
    </SgoConfigProvider>
  </div>
</template>
<style scoped>
.themes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
  width: 100%;
}
.example {
  display: grid;
  gap: 1rem;
  padding: 1rem;
  min-width: 0;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  font-size: 0.875rem;
}
.actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
```
