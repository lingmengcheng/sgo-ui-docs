var e=`<script setup lang="ts">

import {SgoAffix} from '../../src'
const titles=['交互原型','品牌指南','组件清单','验收记录']

<\/script>
<template>
<div class="frame">

<div class="box sgo-scroll-area" tabindex="0" aria-label="文件列表">
<div class="line">团队空间 / 设计交付</div>
<SgoAffix >
<div class="pin"><strong>十二月</strong><span>16 个文件</span></div>
</SgoAffix>
<div v-for="i in 16" :key="i" class="line">
<span>{{titles[(i-1)%4]}}</span>
<time>12 月 {{17-i}} 日</time>
</div>

</div>
</div>
</template>
<style scoped>
.frame{width:100%;display:grid;gap:.75rem;min-width:0}
.box{height:14rem;overflow:auto;overscroll-behavior:contain;background:var(--sgo-color-bg-container);border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);font:400 var(--sgo-navigation-font-size-md)/1.5 var(--sgo-font-family)}
.line,.pin{display:flex;align-items:center;justify-content:space-between;gap:.5rem;min-height:2.6rem;padding-inline:1rem}
.line:not(:last-child){border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 40%, transparent)}
.pin{font-size:var(--sgo-navigation-font-size-md);background:var(--sgo-color-bg-page);border-bottom:1px solid var(--sgo-color-border)}
time,.pin span{font-size:var(--sgo-caption-font-size);color:var(--sgo-color-text-secondary);white-space:nowrap}
strong{font-weight:500}

@media(max-width:480px){.line,.pin{padding-inline:.6rem}}
</style>
`,t=`<script setup lang="ts">
import {ref} from 'vue'
import {SgoAffix, SgoButton, SgoCheckbox, SgoSwitch} from '../../src'
const titles=['交互原型','品牌指南','组件清单','验收记录']
const selected=ref<number[]>([1,3])
const disabled=ref(false)
<\/script>
<template>
<div class="frame">
<SgoSwitch v-model="disabled" size="small">关闭吸附</SgoSwitch>
<div class="box sgo-scroll-area" tabindex="0" aria-label="文件列表">

<div v-for="i in 16" :key="i" class="line">
<SgoCheckbox size="small" :model-value="selected.includes(i)" @change="checked=> selected=checked?[...selected,i]:selected.filter(n=>n!==i)">{{titles[(i-1)%4]}} · {{17-i}}</SgoCheckbox>
<time>12 月 {{17-i}} 日</time>
</div>
<SgoAffix :offset-bottom="0" :disabled="disabled">
<div class="pin"><span>已选 {{selected.length}} 项</span><SgoButton variant="text" size="small" :disabled="!selected.length" @click="selected=[]">取消选择</SgoButton></div>
</SgoAffix>
</div>
</div>
</template>
<style scoped>
.frame{width:100%;display:grid;gap:.75rem;min-width:0}
.box{height:14rem;overflow:auto;overscroll-behavior:contain;background:var(--sgo-color-bg-container);border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);font:400 var(--sgo-navigation-font-size-md)/1.5 var(--sgo-font-family)}
.line,.pin{display:flex;align-items:center;justify-content:space-between;gap:.5rem;min-height:2.6rem;padding-inline:1rem}
.line:not(:last-child){border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 40%, transparent)}
.pin{font-size:var(--sgo-navigation-font-size-md);background:var(--sgo-color-bg-container);border-top:1px solid var(--sgo-color-border)}
time,.pin span{font-size:var(--sgo-caption-font-size);color:var(--sgo-color-text-secondary);white-space:nowrap}
strong{font-weight:500}

@media(max-width:480px){.line,.pin{padding-inline:.6rem}}
</style>
`,n=`<script setup lang="ts">
import {ref} from 'vue'
import {SgoAffix, SgoCheckbox} from '../../src'
const titles=['交互原型','品牌指南','组件清单','验收记录']
const recent=ref(false)
<\/script>
<template>
<div class="frame">

<div class="box sgo-scroll-area" tabindex="0" aria-label="文件列表">
<div class="line">团队空间 / 设计交付</div>
<SgoAffix v-slot="{fixed}" :offset-top="12">
<div class="pin"><SgoCheckbox v-model="recent" size="small">仅看最近一周</SgoCheckbox><span>{{ fixed?'已固定':'全部文件' }}</span></div>
</SgoAffix>
<div v-for="i in (recent?7:16)" :key="i" class="line">
<span>{{titles[(i-1)%4]}}</span>
<time>12 月 {{17-i}} 日</time>
</div>

</div>
</div>
</template>
<style scoped>
.frame{width:100%;display:grid;gap:.75rem;min-width:0}
.box{height:14rem;overflow:auto;overscroll-behavior:contain;background:var(--sgo-color-bg-container);border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);font:400 var(--sgo-navigation-font-size-md)/1.5 var(--sgo-font-family)}
.line,.pin{display:flex;align-items:center;justify-content:space-between;gap:.5rem;min-height:2.6rem;padding-inline:1rem}
.line:not(:last-child){border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 40%, transparent)}
.pin{font-size:var(--sgo-navigation-font-size-md);background:var(--sgo-color-bg-page);border-bottom:1px solid var(--sgo-color-border)}
time,.pin span{font-size:var(--sgo-caption-font-size);color:var(--sgo-color-text-secondary);white-space:nowrap}
strong{font-weight:500}
.pin::before{content:"";position:absolute;inset:-12px 0 100%;background:var(--sgo-color-bg-container)}
@media(max-width:480px){.line,.pin{padding-inline:.6rem}}
</style>
`,r=`<script setup lang="ts">
import { SgoAlert } from '../../src'
<\/script>
<template><SgoAlert title="正在同步记录">同步完成后列表将自动更新。</SgoAlert></template>
`,i=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoAlert, SgoButton } from '../../src'
const visible=ref(true)
<\/script>
<template>
  <SgoAlert v-if="visible" type="warning" title="草稿将在七天后过期" closable @close="visible=false"/>
  <SgoButton v-else @click="visible=true">重新显示提醒</SgoButton>
</template>
`,a=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoAnchor } from '../../src'
const region = ref<HTMLElement>()
const links = [
  { href: '#part1-0', title: '概览' },
  { href: '#part1-1', title: '安装' },
  { href: '#part1-2', title: '使用' },
]
<\/script>

<template>
  <div class="stack">
    <SgoAnchor :links="links" :target="region"></SgoAnchor>
    <div ref="region" class="box sgo-scroll-area" tabindex="0">
      <section v-for="(name, i) in ['概览', '安装', '使用']" :id="'part1-' + i" :key="name">
        <strong>{{ name }}</strong>
        <p>{{ ['集中查看团队的项目和成员，了解当前工作进度。','安装依赖后，引入组件和主题样式。','创建第一个项目，邀请成员加入协作。'][i] }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.stack{
 display:grid;
 grid-template-columns:clamp(4.8rem,20%,9rem) minmax(0,1fr);
 align-items:start;
 padding:1rem;
 width:100%;
 gap:1rem;
 box-sizing:border-box;
 border:1px solid var(--sgo-color-border);
 background:var(--sgo-color-bg-container);
 border-radius:var(--sgo-border-radius);
}
.box{height:12rem;overflow:auto;overscroll-behavior:contain;font:400 var(--sgo-navigation-font-size-md)/1.7 var(--sgo-font-family)}
section{box-sizing:border-box;min-height:65%;padding:.25rem .5rem .75rem 0;border:0}
section:last-child{min-height:100%}
strong{font-size:var(--sgo-font-size-md);font-weight:500;color:var(--sgo-color-text)}
p{margin:.5rem 0;color:var(--sgo-color-text-secondary)}

@media(max-width:480px){.stack{padding:.65rem;gap:.5rem}}
</style>
`,o=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoAnchor } from '../../src'
const region = ref<HTMLElement>()
const links = [
  { href: '#part2-0', title: '概览' },
  { href: '#part2-1', title: '安装' },
  { href: '#part2-2', title: '使用' },
]
<\/script>

<template>
  <div class="stack">
    <SgoAnchor :links="links" :target="region" horizontal :smooth="false"></SgoAnchor>
    <div ref="region" class="box sgo-scroll-area" tabindex="0">
      <section v-for="(name, i) in ['概览', '安装', '使用']" :id="'part2-' + i" :key="name">
        <strong>{{ name }}</strong>
        <p>{{ ['集中查看团队的项目和成员，了解当前工作进度。','安装依赖后，引入组件和主题样式。','创建第一个项目，邀请成员加入协作。'][i] }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.stack{
 display:grid;
 grid-template-columns:minmax(0,1fr);
 align-items:start;
 padding:1rem;
 width:100%;
 gap:1rem;
 box-sizing:border-box;
 border:1px solid var(--sgo-color-border);
 background:var(--sgo-color-bg-container);
 border-radius:var(--sgo-border-radius);
}
.box{height:12rem;overflow:auto;overscroll-behavior:contain;font:400 var(--sgo-navigation-font-size-md)/1.7 var(--sgo-font-family)}
section{box-sizing:border-box;min-height:65%;padding:.25rem .5rem .75rem 0;border:0}
section:last-child{min-height:100%}
strong{font-size:var(--sgo-font-size-md);font-weight:500;color:var(--sgo-color-text)}
p{margin:.5rem 0;color:var(--sgo-color-text-secondary)}

@media(max-width:480px){.stack{padding:.65rem;gap:.5rem}}
</style>
`,s=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoAnchor } from '../../src'
const region = ref<HTMLElement>()
const links = [
  {
    href: '#part3-0',
    title: '概览',
    children: [
      { href: '#part3-1', title: '安装' },
      { href: '#part3-2', title: '使用' },
    ],
  },
]
<\/script>

<template>
  <div class="stack">
    <SgoAnchor :links="links" :target="region"
      ><template #default="{ link, active }"
        ><span class="dot" :class="{active}" />{{ link.title }}</template
      ></SgoAnchor
    >
    <div ref="region" class="box sgo-scroll-area" tabindex="0">
      <section v-for="(name, i) in ['概览', '安装', '使用']" :id="'part3-' + i" :key="name">
        <strong>{{ name }}</strong>
        <p>{{ ['集中查看团队的项目和成员，了解当前工作进度。','安装依赖后，引入组件和主题样式。','创建第一个项目，邀请成员加入协作。'][i] }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.stack{
 display:grid;
 grid-template-columns:clamp(4.8rem,20%,9rem) minmax(0,1fr);
 align-items:start;
 padding:1rem;
 width:100%;
 gap:1rem;
 box-sizing:border-box;
 border:1px solid var(--sgo-color-border);
 background:var(--sgo-color-bg-container);
 border-radius:var(--sgo-border-radius);
}
.box{height:12rem;overflow:auto;overscroll-behavior:contain;font:400 var(--sgo-navigation-font-size-md)/1.7 var(--sgo-font-family)}
section{box-sizing:border-box;min-height:65%;padding:.25rem .5rem .75rem 0;border:0}
section:last-child{min-height:100%}
strong{font-size:var(--sgo-font-size-md);font-weight:500;color:var(--sgo-color-text)}
p{margin:.5rem 0;color:var(--sgo-color-text-secondary)}
.dot{width:5px;height:5px;border-radius:50%;background:var(--sgo-color-border);margin-right:.45em}.active{background:currentColor}
@media(max-width:480px){.stack{padding:.65rem;gap:.5rem}}
</style>
`,c=`<script setup lang="ts">
import { SgoAutocomplete } from '../../src'
import { ref } from 'vue'
const word = ref('')
<\/script>
<template>
  <SgoAutocomplete
    v-model="word"
    :options="['南京', '南昌', '南宁', '杭州']"
    allow-clear
    placeholder="输入城市"
    aria-label="城市"
  />
</template>
`,l=`<script setup lang="ts">
import { SgoAutocomplete } from '../../src'
const people = [
  { name: '林溪', team: '设计' },
  { name: '陈晨', team: '研发' },
  { name: '王晓', team: '已停用', disabled: true },
]
<\/script>
<template>
  <SgoAutocomplete
    :options="people"
    value-key="name"
    placeholder="查找成员"
    aria-label="成员"
    highlight-first-item
  >
    <template #default="{ item, label }">
      {{ label }}
      <span v-if="typeof item !== 'string'" class="team">{{ item.team }}</span>
    </template>
  </SgoAutocomplete>
</template>
<style scoped>
.team {
  margin-inline-start:auto;
  padding-inline-start:1rem;
  font-size:var(--sgo-caption-font-size);
  color:var(--sgo-color-text-secondary);
  white-space:nowrap;
}
</style>
`,u=`<script setup lang="ts">
import { SgoAutocomplete } from '../../src'
let failOnce = true
async function find(query: string, signal: AbortSignal) {
  await new Promise((resolve) => setTimeout(resolve, 400))
  signal.throwIfAborted()
  if (failOnce) {
    failOnce = false
    throw new Error('模拟网络错误')
  }
  return ['界面设计', '春季文档整理', '功能测试'].filter((item) => item.includes(query))
}
<\/script>
<template>
  <SgoAutocomplete
    :fetch-suggestions="find"
    :debounce="250"
    placeholder="输入项目名称"
    aria-label="项目名称"
    allow-clear
  />
</template>
`,d=`<script setup lang="ts">
import { SgoAvatar } from '../../src'
<\/script>
<template>
  <SgoAvatar alt="林清">林</SgoAvatar>
  <SgoAvatar shape="square" alt="设计组">设</SgoAvatar>
</template>
`,f=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoAvatar, SgoSwitch } from '../../src'
const missing=ref(false)
const logo='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#d96538"/><path d="M6 28L16 15L23 23L35 10" stroke="white" stroke-width="4" fill="none"/></svg>')
<\/script>
<template>
  <SgoAvatar :src="missing?'data:image/png;base64,AA==':logo" alt="工作室" size="large">工</SgoAvatar>
  <SgoSwitch v-model="missing">模拟图片失效</SgoSwitch>
</template>
`,p=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoBackTop } from '../../src'
const region = ref<HTMLElement>()
<\/script>

<template>
  <div class="frame">
    <div ref="region" class="box sgo-scroll-area" tabindex="0">
      <div v-for="i in 16" :key="i" class="line"><time>12 月 {{ 17-i }} 日</time><span>{{ ['发布新版本','更新帮助中心','归档已完成项目','同步成员信息'][(i-1)%4] }}</span></div>
    </div>
    <SgoBackTop :duration="450" :target="region" position="absolute" :visibility-height="100" :right="16" :bottom="16" />
  </div>
</template>

<style scoped>
.frame{position:relative;width:100%}
.box{
 height:13rem;
 overflow:auto;
 overscroll-behavior:contain;
 background:var(--sgo-color-bg-container);
 border:1px solid var(--sgo-color-border);
 border-radius:var(--sgo-border-radius);
 padding-inline:1rem;
}
.line{
 display:flex;
 align-items:center;
 gap:1rem;
 min-height:2.6rem;
 font:400 var(--sgo-navigation-font-size-md)/1.5 var(--sgo-font-family);
 color:var(--sgo-color-text);
 border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 48%,transparent);
}
time{min-width:5em;font-size:var(--sgo-caption-font-size);color:var(--sgo-color-text-secondary);font-variant-numeric:tabular-nums}
@media(max-width:460px){.box{padding-inline:.6rem}.line{gap:.5rem}}
</style>
`,m=`<script setup lang="ts">
import { ChevronUp } from '@lucide/vue'
import { ref } from 'vue'
import { SgoBackTop } from '../../src'
const region = ref<HTMLElement>()
<\/script>

<template>
  <div class="frame">
    <div ref="region" class="box sgo-scroll-area" tabindex="0">
      <div v-for="i in 16" :key="i" class="line"><time>12 月 {{ 17-i }} 日</time><span>{{ ['发布新版本','更新帮助中心','归档已完成项目','同步成员信息'][(i-1)%4] }}</span></div>
    </div>
    <SgoBackTop
      :target="region"
      position="absolute"
      :visibility-height="0"
      :smooth="false"
      right="1rem"
      bottom="1rem"
      >
      <span class="caption"><ChevronUp :size="14" aria-hidden="true"/>顶部</span>
    </SgoBackTop>
  </div>
</template>

<style scoped>
.caption{display:grid;justify-items:center;line-height:1;font-size:.75rem}
.caption svg{margin-block:-2px -1px}
.frame .sgo-back-top{padding:0;aspect-ratio:1;border-radius:50%}
.frame{position:relative;width:100%}
.box{
 height:13rem;
 overflow:auto;
 overscroll-behavior:contain;
 background:var(--sgo-color-bg-container);
 border:1px solid var(--sgo-color-border);
 border-radius:var(--sgo-border-radius);
 padding-inline:1rem;
}
.line{
 display:flex;
 align-items:center;
 gap:1rem;
 min-height:2.6rem;
 font:400 var(--sgo-navigation-font-size-md)/1.5 var(--sgo-font-family);
 color:var(--sgo-color-text);
 border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 48%,transparent);
}
time{min-width:5em;font-size:var(--sgo-caption-font-size);color:var(--sgo-color-text-secondary);font-variant-numeric:tabular-nums}
@media(max-width:460px){.box{padding-inline:.6rem}.line{gap:.5rem}}
</style>
`,h=`<script setup lang="ts">
import { SgoBadge, SgoAvatar } from '../../src'
<\/script>
<template>
  <SgoBadge :count="6" label="6 条未读消息"><SgoAvatar alt="陈星">陈</SgoAvatar></SgoBadge>
  <SgoBadge dot label="有更新">公告</SgoBadge>
</template>
`,g=`<script setup lang="ts">
import { SgoBadge } from '../../src'
<\/script>
<template>
  待审 <SgoBadge :count="0" show-zero/>
  已读 <SgoBadge :count="128" :max="99"/>
</template>
`,_=`<script setup lang="ts">
import { SgoBorderBeam } from '../../src'
<\/script>
<template>
  <SgoBorderBeam style="padding: 16px">本周精选 · 设计系统更新</SgoBorderBeam>
</template>
`,v=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoBorderBeam, SgoButton } from '../../src'
const paused = ref(false)
<\/script>
<template>
  <SgoBorderBeam :paused="paused" :duration="2400" style="padding: 12px">
    <SgoButton @click="paused = !paused">{{ paused ? '继续流光' : '暂停流光' }}</SgoButton>
  </SgoBorderBeam>
</template>
`,y=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoBorderBeam, SgoButton } from '../../src'

const duration = ref(4000)
const startAngle = ref(90)
const reverse = ref(false)
<\/script>

<template>
  <div class="controls">
    <SgoBorderBeam :duration="duration" :start-angle="startAngle" :reverse="reverse"
      :thickness="3" :length="70" style="padding: 20px">
      正在同步项目资料
    </SgoBorderBeam>
    <label>每圈 {{ duration }} 毫秒
      <input v-model.number="duration" type="range" min="0" max="8000" step="500" />
    </label>
    <label>起点 {{ startAngle }}°
      <input v-model.number="startAngle" type="range" min="0" max="360" step="15" />
    </label>
    <SgoButton @click="reverse = !reverse">{{ reverse ? '切换为顺时针' : '切换为逆时针' }}</SgoButton>
  </div>
</template>

<style scoped>
.controls{display:grid;gap:var(--sgo-spacing-lg);width:min(100%,24rem)}
label{display:grid;gap:var(--sgo-spacing-xs)}
input{accent-color:var(--sgo-color-primary);width:100%;margin:0}
</style>
`,b=`<script setup lang="ts">
import { SgoBreadcrumb } from '../../src'
<\/script>
<template>
  <SgoBreadcrumb aria-label="当前路径" :items="[{title:'组件总览',href:'#/overview'},{title:'导航组件'},{title:'面包屑'}]" />
</template>
`,x=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoBreadcrumb } from '../../src'
const path = ref([
  { title: '设计空间', href: '#workspace' },
  { title: '品牌资产', href: '#brand' },
  { title: '春季画册', href: '#spring' },
  { title: '封面定稿' },
])
const depth = ref(path.value.length)
function navigate(_: unknown, index: number, event: MouseEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  depth.value = index + 1
}
<\/script>
<template>
  <section>
    <SgoBreadcrumb aria-label="项目位置" :items="path.slice(0, depth)" @navigate="navigate">
      <template #separator>›</template>
      <template #item="{ item, current }"
        ><strong v-if="current">{{ item.title }}</strong
        ><template v-else>{{ item.title }}</template></template
      >
    </SgoBreadcrumb>
    <button v-if="depth < path.length" @click="depth = path.length">返回封面定稿</button>
  </section>
</template>
<style scoped>
button {
  font: inherit;
  color: var(--sgo-color-primary-text);
  border: none;
  cursor: pointer;
  background: transparent;
  padding: 0;
  margin-top: 1rem;
}
</style>
`,S=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoBreadcrumb } from '../../src'
const expanded = ref(false)
const items = ['工作空间', '内容中心', '产品摄影', '春夏系列', '外景', '日落原片'].map((title) => ({ title }))
<\/script>
<template>
  <SgoBreadcrumb
    v-model:expanded="expanded"
    aria-label="文件夹层级"
    :items="items"
    :max-items="3"
    :toggle-labels="['展开隐藏的 ' + (items.length - 3) + ' 层', '收起中间路径']"
    separator="›"
  >
    <template #toggle="{ count, expanded: open }">{{ open ? '收起' : count + ' 层' }}</template>
  </SgoBreadcrumb>
</template>
`,C=`<script setup lang="ts">
import { SgoButton } from '../../src'
<\/script>

<template>
  <SgoButton type="primary">新建项目</SgoButton>
  <SgoButton>导入项目</SgoButton>
</template>
`,w=`<script setup lang="ts">
import { SgoButton } from '../../src'
<\/script>

<template>
  <div class="stack">
    <SgoButton style="width:160px">固定宽度</SgoButton>
    <SgoButton block>占满容器</SgoButton>
  </div>
</template>

<style scoped>
.stack { display: grid; width: min(100%, 26rem); gap: .75rem; justify-items: start }
</style>
`,T=`<script setup lang="ts">
import { SgoButton } from '../../src'

const colors = { default: '默认', primary: '主色', danger: '危险', blue: '蓝色', green: '绿色', purple: '紫色' }
const variants = { solid: '实心', outlined: '描边', dashed: '虚线', filled: '填充', text: '文字', link: '链接' }
<\/script>

<template>
  <div class="palette">
    <div v-for="(title, variant) in variants" :key="variant" class="line">
      <span>{{ title }}</span>
      <div class="swatches">
        <SgoButton v-for="(name, color) in colors" :key="color" :color="color" :variant="variant">{{ name }}</SgoButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.palette { container-type: inline-size; width: 100%; display: grid; gap: 1rem }
.line { display: grid; grid-template-columns: 4rem 1fr; align-items: center }
span { color: var(--sgo-color-text-secondary); font-size: .8125rem }
.swatches { display: grid; grid-template-columns: repeat(6, 1fr); justify-items: center; max-width: 31rem; gap: .75rem .25rem }
@container (max-width: 30rem) {
  .line { grid-template-columns: 1fr; gap: .5rem }
  .swatches { grid-template-columns: repeat(3, 1fr) }
}
</style>
`,E=`<script setup lang="ts">
import { SgoButton } from '../../src'

const colors = ['blue', 'purple', 'cyan', 'green', 'magenta', 'pink', 'red', 'orange', 'yellow', 'volcano', 'geekblue', 'lime', 'gold'] as const
<\/script>

<template>
  <SgoButton v-for="color in colors" :key="color" :color="color" variant="outlined">{{ color }}</SgoButton>
</template>
`,D=`<script setup lang="ts">
import { SgoButton } from '../../src'
<\/script>

<template>
  <SgoButton danger>移除</SgoButton>
  <SgoButton type="primary" danger>永久删除</SgoButton>
  <SgoButton type="text" danger>撤销授权</SgoButton>
  <SgoButton type="link" danger>退出项目</SgoButton>
  <SgoButton danger color="blue" variant="outlined">查看详情</SgoButton>
</template>
`,O=`<script setup lang="ts">
import { SgoButton } from '../../src'
const variants = ['solid', 'outlined', 'dashed', 'filled', 'text', 'link'] as const
<\/script>

<template>
  <div class="comparison">
    <div v-for="variant in variants" :key="variant">
      <SgoButton color="primary" :variant="variant">可用</SgoButton>
      <SgoButton color="primary" :variant="variant" disabled>禁用</SgoButton>
    </div>
  </div>
</template>

<style scoped>
.comparison { display: flex; flex-wrap: wrap; gap: 1rem }
.comparison > div { display: grid; justify-items: center; gap: .75rem }
</style>
`,k=`<script setup lang="ts">
import { SgoButton, SgoSpaceCompact } from '../../src'
<\/script>

<template>
  <SgoButton color="danger">只传颜色</SgoButton>
  <SgoButton variant="solid">只传 solid</SgoButton>
  <SgoButton variant="filled">只传 filled</SgoButton>
  <SgoSpaceCompact color="green" variant="outlined" aria-label="按钮组优先级">
    <SgoButton>继承</SgoButton>
    <SgoButton type="primary">预设</SgoButton>
    <SgoButton color="danger" variant="filled">覆盖</SgoButton>
  </SgoSpaceCompact>
</template>
`,A=`<script setup lang="ts">
import { SgoButton } from '../../src'
import { ref, useTemplateRef } from 'vue'
const download = useTemplateRef<InstanceType<typeof SgoButton>>('download')
const active = ref(false)
<\/script>

<template>
  <SgoButton ref="download" color="primary" variant="solid" @focus="active = true" @blur="active = false"
    @keydown.esc="download?.blur()">下载文件</SgoButton>
  <SgoButton @click="download?.focus({ preventScroll: true })">聚焦下载按钮</SgoButton>
  <output>{{ active ? download?.element?.textContent + '已聚焦' : '未聚焦' }}</output>
</template>
`,j=`<script setup lang="ts">
import { SgoButton } from '../../src'
<\/script>

<template>
  <div class="cover">
    <SgoButton ghost>预览</SgoButton>
    <SgoButton variant="outlined" ghost color="primary">编辑</SgoButton>
    <SgoButton variant="outlined" ghost color="danger">删除</SgoButton>
    <SgoButton ghost disabled>归档</SgoButton>
  </div>
</template>

<style scoped>
.cover {
  display: flex;
  flex-wrap: wrap;
  gap: .75rem;
  width: 100%;
  padding: 1.5rem;
  border-radius: var(--sgo-border-radius);
  background: linear-gradient(115deg, #151921, #30282b);
}
</style>
`,M=`<script setup lang="ts">
import { SgoButton } from '../../src'
import { Download, Share2, Ellipsis } from '@lucide/vue'
<\/script>

<template>
  <SgoButton color="primary" variant="solid" :icon="Download">下载</SgoButton>
  <SgoButton :icon="Share2">分享</SgoButton>
  <SgoButton variant="text" :icon="Ellipsis" aria-label="更多操作" />
</template>
`,N=`<script setup lang="ts">
import { ArrowLeft, ArrowRight, Search, Upload, X } from '@lucide/vue'
import { SgoButton } from '../../src'
<\/script>

<template>
  <SgoButton type="text" shape="circle" aria-label="关闭">
    <template #icon><X class="sgo-hover-pop" aria-hidden="true" /></template>
  </SgoButton>
  <SgoButton>
    <template #icon>
      <ArrowLeft class="sgo-hover-nudge" style="--sgo-hover-distance: -3px" aria-hidden="true" />
    </template>
    上一步
  </SgoButton>
  <SgoButton icon-placement="end">
    下一步
    <template #icon><ArrowRight class="sgo-hover-nudge" aria-hidden="true" /></template>
  </SgoButton>
  <SgoButton>
    <template #icon><Upload class="sgo-hover-lift" aria-hidden="true" /></template>
    上传
  </SgoButton>
  <SgoButton>
    <template #icon><Search class="sgo-hover-zoom" aria-hidden="true" /></template>
    搜索
  </SgoButton>
</template>
`,P=`<script setup lang="ts">
import { ref } from 'vue'
import { RefreshCw } from '@lucide/vue'
import { SgoButton } from '../../src'
import { SgoSwitch } from '../../src'

const busy = ref(false)
<\/script>

<template>
  <SgoSwitch v-model="busy">加载中</SgoSwitch>
  <SgoButton color="primary" variant="solid" :icon="RefreshCw" :loading="busy">刷新</SgoButton>
</template>
`,F=`<script setup lang="ts">
import { Hourglass } from '@lucide/vue'
import { SgoButton } from '../../src'
<\/script>

<template>
  <SgoButton loading>默认</SgoButton>
  <SgoButton :loading="{ indicator: 'orbit' }">四点旋转</SgoButton>
  <SgoButton loading>
    <template #loadingIcon><Hourglass aria-hidden="true" /></template>
    插槽
  </SgoButton>
</template>
`,I=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton } from '../../src'

const type = ref('button')
function inspect(event: MouseEvent) {
  if (event.currentTarget instanceof HTMLButtonElement) type.value = event.currentTarget.type
}
<\/script>

<template>
  <SgoButton html-type="button" @click="inspect">button</SgoButton>
  <SgoButton html-type="submit" @click="inspect">submit</SgoButton>
  <SgoButton html-type="reset" @click="inspect">reset</SgoButton>
  <code aria-live="polite">type="{{ type }}"</code>
</template>
`,L=`<script setup lang="ts">
import { SgoButton } from '../../src'
<\/script>

<template>
  <SgoButton type="primary" href="#/guide">快速开始</SgoButton>
  <SgoButton href="https://vuejs.org/" target="_blank">Vue 文档</SgoButton>
  <SgoButton href="#/guide" disabled>暂不可用</SgoButton>
</template>
`,R=`<script setup lang="ts">
import { SgoButton } from '../../src'
<\/script>

<template>
  <SgoButton type="primary">主要按钮</SgoButton>
  <SgoButton type="default">默认按钮</SgoButton>
  <SgoButton type="dashed">添加一项</SgoButton>
  <SgoButton type="text">文字按钮</SgoButton>
  <SgoButton type="link">查看详情</SgoButton>
</template>
`,z=`<script setup lang="ts">
import { SgoButton } from '../../src'
<\/script>

<template>
  <div class="comparison">
    <div><SgoButton type="primary">删除</SgoButton><code>type="primary"</code></div>
    <div><SgoButton type="primary" color="danger">删除</SgoButton><code>只加 color="danger"</code></div>
    <div><SgoButton type="primary" variant="outlined">删除</SgoButton><code>只加 variant="outlined"</code></div>
    <div><SgoButton type="primary" color="danger" variant="outlined">删除</SgoButton><code>同时加 color="danger" variant="outlined"</code></div>
  </div>
</template>

<style scoped>
.comparison { display: grid; gap: .9rem; min-width: 0 }
.comparison > div { display: flex; gap: 1rem; align-items: center }
code { font-size: .8125rem; color: var(--sgo-color-text-secondary); overflow-wrap: anywhere }
</style>
`,B=`<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { SgoButton } from '../../src'
<\/script>

<template>
  <SgoButton shape="default" :icon="Plus">圆角</SgoButton>
  <SgoButton shape="round" :icon="Plus">胶囊</SgoButton>
  <SgoButton :icon="Plus" aria-label="新增" />
  <SgoButton shape="circle" :icon="Plus" aria-label="新增（圆形）" />
</template>
`,V=`<script setup lang="ts">
import { SgoButton } from '../../src'
import { ref } from 'vue'
import { Search, Plus } from '@lucide/vue'
import { SgoRadioGroup, SgoRadio, type SgoSize } from '../../src'

const sizes = { small: '小号', medium: '中号', large: '大号' }
const size = ref<SgoSize>('medium')
<\/script>

<template>
  <div class="sizes">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="预览尺寸">
      <SgoRadio v-for="(label, item) in sizes" :key="String(item)" :value="item">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoButton :size="size" color="primary" variant="solid" :icon="Search">搜索</SgoButton>
      <SgoButton :size="size">筛选</SgoButton>
      <SgoButton :size="size" shape="circle" aria-label="新增" :icon="Plus" />
    </div>
  </div>
</template>

<style scoped>
.sizes { display: grid; justify-items: start; gap: 1rem }
.sample { display: flex; align-items: center; flex-wrap: wrap; min-height: 3rem; gap: .75rem }
</style>
`,H=`<script setup lang="ts">
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { SgoButton } from '../../src'
<\/script>

<template>
  <SgoButton>
    <template #icon><ArrowLeft aria-hidden="true" /></template>
    上一步
  </SgoButton>
  <SgoButton icon-placement="end" color="primary" variant="solid">
    下一步
    <template #icon><ArrowRight aria-hidden="true" /></template>
  </SgoButton>
</template>
`,U=`<script setup lang="ts">
import { SgoButton, SgoConfigProvider } from '../../src'
<\/script>

<template>
  <SgoButton type="primary">保存</SgoButton>
  <SgoButton :auto-insert-space="false">保存</SgoButton>
  <SgoConfigProvider :button="{ autoInsertSpace: false }">
    <SgoButton>取消</SgoButton>
  </SgoConfigProvider>
</template>
`,W=`<script setup lang="ts">
import { ref } from 'vue'
import { AlignLeft, AlignCenter, AlignRight } from '@lucide/vue'
import { SgoButton } from '../../src'

const positions = { left: AlignLeft, center: AlignCenter, right: AlignRight }
const labels = { left: '左对齐', center: '居中', right: '右对齐' }
const align = ref<keyof typeof positions>('center')
<\/script>

<template>
  <div class="editor">
    <div role="group" aria-label="文字对齐">
      <SgoButton v-for="(icon, key) in positions" :key="key" :icon="icon"
        :aria-label="labels[key]" :aria-pressed="align === key"
        :variant="align === key ? 'outlined' : 'text'" color="primary"
        @click="align = key" />
    </div>
    <p :style="{ textAlign: align }">山色入窗，光落纸上。</p>
    <div>当前为{{ labels[align] }}，<SgoButton variant="link" color="primary"
      @click="align = 'left'">恢复左对齐</SgoButton></div>
  </div>
</template>

<style scoped>
.editor { width: min(100%, 30rem); font-size: .875rem }
[role="group"] { display: flex; gap: .4rem }
p { margin: .75rem 0; background: var(--sgo-color-bg-container); padding: 1.25rem .75rem; font: 1.125rem/1.6 serif }
</style>
`,G=`<script setup lang="ts">
import { SgoButton } from '../../src'
<\/script>

<template>
  <SgoButton color="primary" variant="solid">实心按钮</SgoButton>
  <SgoButton color="primary" variant="outlined">描边按钮</SgoButton>
  <SgoButton color="primary" variant="dashed">虚线按钮</SgoButton>
  <SgoButton color="primary" variant="filled">填充按钮</SgoButton>
  <SgoButton color="primary" variant="text">文字按钮</SgoButton>
  <SgoButton color="primary" variant="link">链接按钮</SgoButton>
</template>
`,K=`<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { RefreshCw } from '@lucide/vue'
import { SgoButton } from '../../src'

const busy = ref(false)
const result = ref('选择等待时长')
let timer: number

function run(ms: number) {
  busy.value = true
  result.value = '等待中…'
  timer = window.setTimeout(() => {
    busy.value = false
    result.value = ms + 'ms · 已完成'
  }, ms)
}
onUnmounted(() => window.clearTimeout(timer))
<\/script>

<template>
  <SgoButton color="primary" variant="solid" :icon="RefreshCw"
    :loading="busy && { delay: 300 }"
    @click="run(100)">100ms</SgoButton>
  <SgoButton :icon="RefreshCw" :loading="busy && { delay: 300 }" @click="run(1800)">
    1800ms
  </SgoButton>
  <span aria-live="polite">{{ result }}</span>
</template>

<style scoped>
span { width: 100%; text-align: center; font-size: .875rem }
</style>
`,q=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoInput, SgoButton } from '../../src'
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
<\/script>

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
`,J=`<script setup lang="ts">
import { SgoCard } from '../../src'
<\/script>

<template>
  <SgoCard>本周的项目周报已生成，可以在工作区中查看。</SgoCard>
</template>
`,Y=`<script setup lang="ts">
import { SgoCard, SgoProgress, SgoTag } from '../../src'
<\/script>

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
`,X=`<script setup lang="ts">
import { SgoCard, SgoTag } from '../../src'
<\/script>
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
`,Z=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoSwitch } from '../../src'
const loading = ref(false)
const selected = ref('')
const items = [
  ['项目概览', '轻抬', ''],
  ['作品集', '微缩放', 'sgo-hover-zoom'],
  ['更新记录', '水平移动', 'sgo-hover-nudge'],
]
<\/script>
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
`,Q=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoCountUp, SgoButton, SgoLoading, SgoSwitch } from '../../src'
const busy = ref(false)
const amount = ref(2580.36)
const precise = ref(true)
async function refresh() {
  busy.value = true
  await new Promise((resolve) => setTimeout(resolve, 1100))
  amount.value += 120.25

  busy.value = false
}
<\/script>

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
`,$=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoCard, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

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
`,ee=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoSwitch } from '../../src'
const flush = ref(true)
const tasks = [
  { name: '需求评审', status: '已完成' },
  { name: '交互走查', status: '进行中' },
  { name: '试用反馈', status: '待开始' },
]
<\/script>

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
`,te=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoSwitch } from '../../src'
const bordered = ref(true)
const divided = ref(true)
<\/script>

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
`,ne=`<script setup lang="ts">
import { SgoCascader } from '../../src'
const nodes=[{label:'华东',value:1,children:[{label:'上海',value:2},{label:'杭州',value:3},{label:'南京',value:4,disabled:true}]},{label:'华南',value:5,children:[{label:'广州',value:6},{label:'深圳',value:7}]}]
<\/script>

<template>
  <SgoCascader aria-label="开始区域" :options="nodes" multiple :max-tag-count="1" searchable show-select-all clearable placeholder="选择开始区域"/>
</template>
`,re=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCascader } from '../../src'
const nodes=[{label:'产品部',value:1,children:[{label:'设计组',value:2},{label:'研发组',value:3}]},{label:'市场部',value:4}]
const path=ref<number[]>([])
<\/script>

<template>
  <SgoCascader aria-label="所属部门" v-model="path" :options="nodes" clearable />
  <output>路径键 {{ path.join(' / ') || '未选择' }}</output>
</template>
`,ie=`<script setup lang="ts">
import { ref } from 'vue'
import { Search } from '@lucide/vue'
import { SgoCascader, SgoInput } from '../../src'
const nodes=[{label:'华东',value:1,children:[{label:'运营组',value:2},{label:'销售组',value:3,disabled:true}]},{label:'华南',value:4,children:[{label:'运营组',value:5}]}]
const path=ref<(number|string)[]>([])
<\/script>

<template>
  <SgoCascader v-model="path" searchable clearable :options="nodes" aria-label="查找团队">
    <template #search="{query,update}">
      <SgoInput width="100%" clearable aria-label="查找团队" placeholder="搜索区域或组名"
        :model-value="query" @update:model-value="update">
        <template #prefix><Search/></template>
      </SgoInput>
    </template>
  </SgoCascader>
  <output>{{path.join(' / ') || '未选择'}}</output>
</template>
`,ae=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCascader } from '../../src'
const nodes=[{label:'研发中心',value:1,children:[{label:'平台组',value:2},{label:'应用组',value:3}]},{label:'市场部',value:4}]
const value=ref<(string|number)[]>([])
<\/script>

<template>
  <SgoCascader aria-label="所属团队" :options="nodes" expand-trigger="hover" v-model="value"/>
  <output>{{value.join(" / ")}}</output>
</template>
`,oe=`<script setup lang="ts">
import { SgoCascader } from '../../src'
const nodes=[{label:'全国',value:0,isLeaf:false}]
async function load(){
  await new Promise(resolve=>setTimeout(resolve,500))
  return [{label:'上海',value:1},{label:'杭州',value:2}]
}
<\/script>

<template>
  <SgoCascader aria-label="城市路径" :options="nodes" :load="load" searchable clearable/>
</template>
`,se=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCascader } from '../../src'
const paths=ref([[1,2],[1,3],[4]])
const nodes=[{label:'研发中心',value:1,children:[{label:'平台组',value:2},{label:'应用组',value:3}]},{label:'市场部',value:4}]
<\/script>

<template>
  <SgoCascader v-model="paths" aria-label="授权部门" :options="nodes" multiple check-strictly clearable/>
</template>
`,ce=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCascader } from '../../src'
const regions = [
  {id:0,name:'华东',items:[{id:1,name:'杭州'},{id:2,name:'上海'}]},
  {id:3,name:'华南',items:[{id:4,name:'广州'}]}
]
const fields={value:'id',label:'name',children:'items'}
const value=ref([0,1])
<\/script>

<template>
  <SgoCascader v-model="value" :options="regions" :field-names="fields" clearable aria-label="城市">
    <template #label="{node}">{{node?.label}}</template>
  </SgoCascader>
  <output>路径 {{value.join(' / ')||'未选择'}}</output>
</template>
`,le=`<script setup lang="ts">
import { SgoCascader } from '../../src'

const options = [
  { label: '浙江', value: 'zj', children: [
    { label: '杭州', value: 'hz' },
    { label: '宁波', value: 'nb' },
  ] },
  { label: '江苏', value: 'js', children: [
    { label: '苏州', value: 'sz' },
    { label: '南京', value: 'nj' },
  ] },
]
<\/script>

<template>
  <SgoCascader :options="options" show-search allow-clear placeholder="搜索省份或城市" aria-label="开始城市" />
</template>
`,ue=`<script setup lang="ts">
import { SgoCascader } from '../../src'
const nodes=[{label:'华东',value:1,children:[{label:'上海',value:2},{label:'杭州',value:3},{label:'南京',value:4,disabled:true}]},{label:'华南',value:5,children:[{label:'广州',value:6},{label:'深圳',value:7}]}]
<\/script>

<template>
  <SgoCascader aria-label="区域或城市" :options="nodes" check-strictly clearable/>
</template>
`,de=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoCheckbox, SgoButton } from '../../src'
const data=ref({accepted:false})
const saved=ref(false)
<\/script>

<template>
  <SgoForm :model="data" @submit="saved=true">
    <SgoFormItem label="使用条款" prop="accepted" required>
      <SgoCheckbox v-model="data.accepted" @change="saved=false">我已阅读并同意条款</SgoCheckbox>
    </SgoFormItem>
    <template #actions>
      <SgoButton variant="outlined" html-type="submit" color="primary">确认</SgoButton>
      <output v-if="saved">已确认</output>
    </template>
  </SgoForm>
</template>
`,fe=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup } from '../../src'
const options = [
  {label:'邮件',value:'mail'},
  {label:'短信',value:'sms'},
  {label:'站内信',value:'inbox',disabled:true}
]
const selected=ref(['mail','inbox'])
<\/script>
<template>
  <SgoCheckboxGroup v-model="selected" show-select-all :options="options" aria-label="通知渠道"/>
</template>
`,pe=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckbox } from '../../src'
const checked = ref(false)
<\/script>

<template>
  <SgoCheckbox v-model="checked" name="agreement" required>接受条款</SgoCheckbox>
  <output>{{ checked?'已同意':'未同意' }}</output>
</template>
`,me=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckbox } from '../../src'
const email=ref(true)
const sms=ref(false)
<\/script>

<template>
  <SgoCheckbox v-model="email" variant="border">邮件</SgoCheckbox>
  <SgoCheckbox v-model="sms" variant="border">短信</SgoCheckbox>
</template>
`,he=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckbox } from '../../src'
const status = ref('off')
<\/script>

<template>
  <SgoCheckbox v-model="status" true-value="enabled" false-value="off">发送通知</SgoCheckbox>
  <output>{{ status }}</output>
</template>
`,ge=`<script setup lang="ts">
import { SgoCheckbox } from '../../src'

<\/script>

<template>
  <SgoCheckbox disabled>未开启</SgoCheckbox>
  <SgoCheckbox disabled :model-value="true">已开启</SgoCheckbox>
</template>
`,_e=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup } from '../../src'
const records=[
  {id:0,title:'公开',locked:false},
  {id:1,title:'团队可见',locked:false},
  {id:2,title:'仅管理员',locked:true}
]
const selected=ref([0])
<\/script>

<template>
  <SgoCheckboxGroup v-model="selected" vertical gap=".75rem" :options="records"
    :field-names="{value:'id',label:'title',disabled:'locked'}" aria-label="显示范围"/>
</template>
`,ve=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup, SgoCheckbox } from '../../src'
const items=ref(['姓名'])
<\/script>

<template>
  <SgoCheckboxGroup v-model="items" aria-label="展示字段">
    <SgoCheckbox value="姓名">姓名</SgoCheckbox>
    <SgoCheckbox value="电话">电话</SgoCheckbox>
    <SgoCheckbox value="邮箱">邮箱</SgoCheckbox>
  </SgoCheckboxGroup>
  <output>{{items.join('、')||'未选择'}}</output>
</template>
`,ye=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoCheckboxGroup, SgoButton } from '../../src'
const options=[
  {label:'邮件',value:0},
  {label:'短信',value:1},
  {label:'站内信',value:2,disabled:true}
]
const model=ref({channels:[] as number[]})
const saved=ref(false)
<\/script>

<template>
  <SgoForm :model="model" @submit="saved=true" @reset="saved=false">
    <SgoFormItem prop="channels" label="接收渠道" required>
      <SgoCheckboxGroup v-model="model.channels" name="channels" :options="options" @change="saved=false"/>
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">保存</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output v-if="saved">已保存 {{model.channels.length}} 项</output>
    </template>
  </SgoForm>
</template>
`,be=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoCheckboxGroup, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref(['邮件'])
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoCheckboxGroup v-model="value" :size="size" :options="['邮件','短信']" aria-label="通知方式"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,xe=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup, SgoCheckbox } from '../../src'
const values = ref(['姓名'])
<\/script>

<template>
  <SgoCheckboxGroup v-model="values" :min="1" :max="2" aria-label="展示字段">
    <SgoCheckbox v-for="field in ['姓名','邮箱','电话']" :key="field" :value="field">{{ field }}</SgoCheckbox>
  </SgoCheckboxGroup>
  <output>已选 {{values.length}} / 2</output>
</template>
`,Se=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckbox, SgoButton } from '../../src'
const value=ref(false)
const mixed=ref(true)
<\/script>

<template>
  <SgoCheckbox v-model="value" :indeterminate="mixed" @change="mixed=false">同步设置</SgoCheckbox>
  <SgoButton @click="mixed=true;value=false">恢复半选</SgoButton>
</template>
`,Ce=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup } from '../../src'
const options=[
  {label:'邮件',value:0},
  {label:'短信',value:1},
  {label:'站内信',value:2,disabled:true}
]
const channels=ref([0])
<\/script>

<template>
  <SgoCheckboxGroup v-model="channels" :options="options" aria-label="通知渠道"/>
  <output>选中值 {{channels}}</output>
</template>
`,we=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoCheckbox, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref(true)
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoCheckbox v-model="value" :size="size">接收通知</SgoCheckbox>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,Te=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckboxGroup } from '../../src'
const selected = ref(['邮件'])
const options = ['邮件', '短信']
const variants = [
  { value: 'default', label: '默认' },
  { value: 'border', label: '带边框' },
  { value: 'button', label: '按钮式' }
] as const
<\/script>

<template>
  <div class="variant-comparison">
    <div v-for="item in variants" :key="item.value" class="variant-row">
      <span>{{ item.label }}</span>
      <SgoCheckboxGroup v-model="selected" :options="options" :variant="item.value"
        :aria-label="item.label + '通知渠道'" gap=".625rem" />
    </div>
  </div>
</template>

<style scoped>
.variant-comparison { display:grid; gap:1rem; width:100%; container-type:inline-size }
.variant-row { display:grid; grid-template-columns:4rem minmax(0,1fr); align-items:center; gap:.75rem }
.variant-row > span { color:var(--sgo-color-text-secondary); font-size:.875rem }
@container (max-width:17rem) {
  .variant-row { grid-template-columns:1fr; gap:.25rem }
}
</style>
`,Ee=`<script setup lang="ts">
import { SgoRow, SgoCol } from '../../src'
<\/script>

<template>
  <div class="examples">
    <SgoRow>
      <SgoCol :span="24"><div class="cell">24</div></SgoCol>
    </SgoRow>
    <SgoRow>
      <SgoCol :span="12"><div class="cell">12</div></SgoCol>
      <SgoCol :span="12"><div class="cell">12</div></SgoCol>
    </SgoRow>
    <SgoRow>
      <SgoCol v-for="n in 3" :key="n" :span="8"><div class="cell">8</div></SgoCol>
    </SgoRow>
    <SgoRow>
      <SgoCol v-for="n in 4" :key="n" :span="6"><div class="cell">6</div></SgoCol>
    </SgoRow>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
`,De=`<script setup lang="ts">
import { SgoRow, SgoCol } from '../../src'
<\/script>

<template>
  <SgoRow :wrap="false" :gutter="12">
    <SgoCol flex="6rem"><div class="cell">6rem</div></SgoCol>
    <SgoCol :flex="1"><div class="cell">剩余空间</div></SgoCol>
  </SgoRow>
</template>

<style scoped>
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
`,Oe=`<script setup lang="ts">
import { SgoRow, SgoCol } from '../../src'
<\/script>

<template>
  <div class="examples">
    <SgoRow v-for="n in [0, 8, 16]" :key="n">
      <SgoCol :span="8" :offset="n"
        ><div class="cell">offset {{ n }}</div></SgoCol
      >
    </SgoRow>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
.sgo-row {
  background: var(--sgo-color-bg-page);
}
</style>
`,ke=`<script setup lang="ts">
import { SgoRow, SgoCol } from '../../src'
<\/script>

<template>
  <SgoRow :gutter="12">
    <SgoCol :md="16"><div class="cell">正文</div></SgoCol>
    <SgoCol :span="0" :md="{ span: 8, order: -1 }"><div class="cell">侧栏</div></SgoCol>
  </SgoRow>
</template>

<style scoped>
.cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 13%, var(--sgo-color-bg-container));
  text-align: center;
  border-radius: var(--sgo-border-radius);
  padding: 0.8rem 0;
  color: var(--sgo-color-text);
  overflow-wrap: anywhere;
}
.sgo-row {
  width: 100%;
}
</style>
`,Ae=`<script setup lang="ts">
import { SgoRow, SgoCol } from '../../src'
<\/script>

<template>
  <div class="examples">
    <SgoRow>
      <SgoCol :span="6"><div class="cell">6</div></SgoCol>
      <SgoCol :span="18"><div class="cell">18</div></SgoCol>
    </SgoRow>
    <SgoRow>
      <SgoCol :span="8"><div class="cell">8</div></SgoCol>
      <SgoCol :span="16"><div class="cell">16</div></SgoCol>
      <SgoCol :span="12"><div class="cell">12</div></SgoCol>
    </SgoRow>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
`,je=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRow, SgoCol } from '../../src'
import { computed, onMounted, onUnmounted } from 'vue'
const width = ref(0)
const measure = () => (width.value = window.innerWidth)
onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
})
onUnmounted(() => window.removeEventListener('resize', measure))
const point = computed(
  () =>
    ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'][
      [576, 768, 992, 1200, 1600, Infinity].findIndex((v) => width.value < v)
    ],
)
const columns = computed(() => (width.value >= 992 ? 4 : width.value >= 576 ? 2 : 1))
<\/script>

<template>
  <div class="examples">
    <strong>当前 {{ point }} · 每行 {{ columns }} 列 · span {{ 24 / columns }}</strong>
    <SgoRow :gutter="[12, 12]">
      <SgoCol v-for="n in 4" :key="n" :xs="24" :sm="12" :lg="6">
        <div class="cell">栏目 {{ n }}</div>
      </SgoCol>
    </SgoRow>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
`,Me=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCollapse } from '../../src'
const keys = ref<(string | number)[]>([0])
const items = [
  { key: 0, title: '开始前准备', content: '确认参与人员、文件版本和访问权限。' },
  { key: 1, title: '结束后审核', content: '上传审核记录并整理改进建议。' },
  { key: 2, title: '多机位连播（暂未开放）', disabled: true },
]
<\/script>
<template>
  <SgoCollapse v-model="keys" :items="items" accordion />
  <output>展开键 {{ keys }}</output>
</template>
`,Ne=`<script setup lang="ts">
import { SgoCollapse } from '../../src'
const items = [
  { key: 0, title: '开始前准备', content: '确认参与人员、文件版本和访问权限。' },
  { key: 1, title: '结束后审核', content: '上传审核记录并整理改进建议。' },
]
<\/script>
<template>
  <SgoCollapse :items="items" />
</template>
`,Pe=`<script setup lang="ts">
import { SgoCollapse, SgoInput } from '../../src'
<\/script>
<template>
  <SgoCollapse :items="[{ key: 'note', title: '记录备注' }]" :bordered="false">
    <template #title="{ item }">{{ item.title }}（选填）</template>
    <template #content><SgoInput aria-label="记录备注" placeholder="填写场控提醒" /></template>
  </SgoCollapse>
</template>
`,Fe=`<script setup lang="ts">
import { SgoCollapse, SgoInput } from '../../src'
<\/script>
<template>
  <SgoCollapse ghost collapsible="icon" expand-icon-placement="end" destroy-on-hidden
    :items="[{ key: 'note', title: '临时备注' }]">
    <template #content><SgoInput aria-label="临时备注" placeholder="收起后清空" /></template>
  </SgoCollapse>
</template>
`,Ie=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCollapse, SgoSpaceCompact, SgoButton, type SgoSize } from '../../src'
const size = ref<SgoSize>('medium')
const items = [
  { key: 0, title: '开始前准备', content: '确认参与人员、文件版本和访问权限。' },
  { key: 1, title: '结束后审核', content: '上传审核记录并整理改进建议。' },
]
<\/script>
<template>
  <SgoSpaceCompact>
    <SgoButton variant="outlined" v-for="s in (['small','medium','large'] as const)" :key="s"
      :aria-pressed="size === s" :color="size === s ? 'primary' : 'default'"
      @click="size = s">{{ { small: '小号', medium: '中号', large: '大号' }[s] }}</SgoButton>
  </SgoSpaceCompact>
  <SgoCollapse :size="size" :items="items" />
</template>
`,Le=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCountUp, SgoButton } from '../../src'
const counter = ref<InstanceType<typeof SgoCountUp>>()
<\/script>

<template>
  <SgoCountUp ref="counter" :value="12860" />
  <SgoButton @click="counter?.restart()">重新播放</SgoButton>
</template>
`,Re=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCountUp, SgoButton } from '../../src'
const counter = ref<InstanceType<typeof SgoCountUp>>()
const state = ref('idle')
function play() {
  state.value = 'playing'
  counter.value?.play()
}
<\/script>

<template>
  <div class="stack">
    <SgoCountUp
      ref="counter"
      :autoplay="false"
      mode="count"
      :start-value="100"
      :value="0"
      :delay="300"
      :duration="5000"
      easing="linear"
      suffix="%"
      @finish="state = 'done'"
    />
    <div class="tools">
      <SgoButton :disabled="state === 'playing'" @click="play">{{
        state === 'paused' ? '继续' : state === 'done' ? '重播' : '开始'
      }}</SgoButton>
      <SgoButton
        :disabled="state !== 'playing'"
        @click="counter?.pause(); state = 'paused'"
        >暂停</SgoButton
      >
      <SgoButton :disabled="state === 'done'" @click="counter?.finish()">直接完成</SgoButton>
      <SgoButton
        @click="counter?.reset(); state = 'idle'"
        >重置</SgoButton
      >
      <output>{{ state === 'done' ? '倒数结束' : '' }}</output>
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
.tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
}
</style>
`,ze=`<script setup lang="ts">
import { SgoCountUp } from '../../src'
<\/script>

<template>
  <div class="metrics">
    <div><small>成交额</small><SgoCountUp :value="12580.3" :precision="2" prefix="¥" /></div>
    <div><small>完成率</small><SgoCountUp :value="86.5" :precision="1" suffix="%" /></div>
    <div><small>德国格式</small><SgoCountUp locale="de-DE" :value="4380.25" /></div>
  </div>
</template>

<style scoped>
.metrics {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  gap: 1rem;
}
.metrics > div {
  display: grid;
  gap: 0.25rem;
}
small {
  color: var(--sgo-color-text-secondary);
}
</style>
`,Be=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCountUp, SgoButton } from '../../src'
const modes = ['roll', 'count'] as const
const version = ref(0)
<\/script>

<template>
  <div class="compare" :key="version">
    <div v-for="mode in modes" :key="mode">
      <small>{{ mode === 'roll' ? '逐位翻滚' : '连续计数' }}</small>
      <SgoCountUp :mode="mode" :start-value="120" :value="3860" :duration="2400" />
    </div>
  </div>
  <SgoButton @click="version++">同时重播</SgoButton>
</template>

<style scoped>
.compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: min(100%, 22rem);
  gap: 0.75rem;
}
.compare > div {
  display: grid;
  gap: 0.25rem;
}
small {
  color: var(--sgo-color-text-secondary);
}
</style>
`,Ve=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoCountUp, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoCountUp :size="size" :value="268"><template #suffix><small style="font-size:.6em;margin-inline-start:.25em">人</small></template></SgoCountUp>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,He=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCountUp, SgoButton } from '../../src'
const target = ref(1200)
<\/script>

<template>
  <div class="stack">
    <SgoCountUp :value="target" :duration="1200" mode="count" />
    <div class="tools">
      <SgoButton @click="target -= 500">减少 500</SgoButton>
      <SgoButton @click="target += 500">增加 500</SgoButton>
      <SgoButton @click="target = -120">负数</SgoButton>
      <output>目标 {{ target }}</output>
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
.tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
}
</style>
`,Ue=`<script setup lang="ts">
import { ref } from 'vue'
import { LoaderCircle, Radio, Check, ArrowUp } from '@lucide/vue'
import { SgoIcon, SgoButton } from '../../src'
const round = ref(0)
const running = ref(true)
const icons = [
  ['旋转', LoaderCircle, 'spin'],
  ['脉冲', Radio, 'pulse'],
  ['淡入', Check, 'fade-in'],
  ['上移', ArrowUp, 'slide-up'],
] as const
<\/script>
<template>
  <div class="sample" :key="round">
    <span v-for="[title, icon, motion] in icons" :key="motion">
      <SgoIcon
        :icon="icon"
        size="large"
        status="primary"
        :class="'sgo-animate-' + motion"
        :style="{ animationPlayState: running ? 'running' : 'paused' }"
      />{{ title }}
    </span>
  </div>
  <SgoButton @click="round++" :disabled="!running">重播动效</SgoButton>
  <SgoButton @click="running = !running">{{ running ? '暂停' : '继续' }}</SgoButton>
</template>
<style scoped>
.sample {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(6rem, 1fr));
  gap: 0.75rem;
  width: 100%;
  --sgo-motion-duration-normal: 0.65s;
}
.sample span {
  display: grid;
  justify-items: center;
  gap: 0.6rem;
  background: var(--sgo-color-bg-container);
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  padding: 1rem;
  font-size: 0.875rem;
}
</style>
`,We=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from '../../src'
const value = ref<string | null>(null)
<\/script>

<template>
  <SgoDatePicker v-model="value" aria-label="日期选择" />
  <output>{{ value ?? '尚未选择' }}</output>
</template>
`,Ge=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from '../../src'
const value = ref<string | null>(null)
const meetings = ['2026-12-04', '2026-12-15', '2026-12-22']
<\/script>
<template>
  <SgoDatePicker v-model="value" default-date="2026-12-01" aria-label="选择日期">
    <template #cell="{ date, value, selected }">
      <span :class="{ meeting: meetings.includes(value), selected }">{{ date.getDate() }}</span>
    </template>
  </SgoDatePicker>
  <output aria-live="polite">{{ value || '尚未选择' }}</output>
</template>
<style scoped>
.meeting {
  position: relative;
}
.meeting::after {
  content: '';
  position: absolute;
  bottom: -0.35em;
  left: 50%;
  transform: translateX(-50%);
  width: 0.28em;
  height: 0.28em;
  border-radius: 50%;
  background: var(--sgo-color-primary);
}
.meeting.selected::after {
  background: currentColor;
}
</style>
`,Ke=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker, SgoButton } from '../../src'
const open = ref(false)
<\/script>
<template>
  <SgoButton @click="open = true">打开面板</SgoButton>
  <SgoDatePicker v-model:open="open" placement="topRight" :show-now="false" :allow-clear="false" aria-label="预约时间" />
  <output>{{ open ? '已展开' : '已关闭' }}</output>
</template>
`,qe=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from '../../src'
const value = ref<string | null>('2026-12-14')
<\/script>
<template>
  <SgoDatePicker v-model="value" format="YYYY年MM月DD日" width="15rem" aria-label="选择日期"></SgoDatePicker>
  <output aria-live="polite">{{ value || '尚未选择' }}</output>
</template>
`,Je=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from '../../src'
const value = ref<string | null>('2026-12-14')
<\/script>

<template>
  <SgoDatePicker v-model="value" aria-label="日期选择" min="2026-12-10" max="2026-12-20" />
</template>
`,Ye=`<script setup lang="ts">
import { SgoDatePicker } from '../../src'
import { ref } from 'vue'
const months = ref<string[] | null>(['2026-03', '2026-07'])
<\/script>
<template>
  <SgoDatePicker v-model="months" type="month" mode="range" aria-label="统计月份" />
  <output>{{ months?.join(' 至 ') }}</output>
</template>
`,Xe=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from '../../src'
const value = ref<string[] | null>(null)
<\/script>
<template>
  <SgoDatePicker
    v-model="value"
    mode="multiple"
    :limit="3"
    default-date="2026-12-01"
    aria-label="选择日期集合"
  ></SgoDatePicker>
  <output aria-live="polite">{{ value?.join('、') || '尚未选择' }}</output>
</template>
`,Ze=`<script setup lang="ts">
import { SgoDatePicker } from '../../src'
import { ref } from 'vue'
const items = ref<{ type: 'week' | 'year' | 'month' | 'quarter'; value: string | null; label: string }[]>([
  { type: 'week', label: '周', value: '2026-W51' },
  { type: 'month', label: '年月', value: '2026-12' },
  { type: 'quarter', label: '季度', value: '2026-Q4' },
  { type: 'year', label: '年份', value: '2026' },
])
<\/script>
<template>
  <div v-for="item in items" :key="item.type" class="period">
    <label :for="item.type">{{ item.label }}</label>
    <SgoDatePicker :id="item.type" v-model="item.value" :type="item.type" width="10rem" />
  </div>
</template>
<style scoped>
.period {
  display: grid;
  gap: 0.4rem;
  font-size: var(--sgo-font-size-md);
}
</style>
`,Qe=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from '../../src'
const value = ref<string[] | null>(null)
function day(offset: number) {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}
const shortcuts = [7, 30, 90].map((count) => ({
  label: '近' + count + '天',
  value: () => [day(1 - count), day(0)],
}))
<\/script>
<template>
  <SgoDatePicker
    v-model="value"
    mode="range"
    :shortcuts="shortcuts"
    aria-label="选择日期集合"
  ></SgoDatePicker>
  <output aria-live="polite">{{ value?.join('、') || '尚未选择' }}</output>
</template>
`,$e=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from '../../src'
const value = ref<string[] | null>(null)
<\/script>
<template>
  <SgoDatePicker
    v-model="value"
    mode="range"
    default-date="2026-12-01"
    range-separator=" 至 "
    aria-label="选择日期集合"
  ></SgoDatePicker>
  <output aria-live="polite">{{ value?.join('、') || '尚未选择' }}</output>
</template>
`,et=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker, SgoForm, SgoFormItem, SgoButton } from '../../src'
const data = ref({ period: null as string[] | null })
const saved = ref(false)
<\/script>
<template>
  <SgoForm :model="data" @submit="saved = true" @reset="saved = false">
    <SgoFormItem label="出差日期" prop="period" required>
      <SgoDatePicker v-model="data.period" mode="range" @change="saved = false" />
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">保存</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output role="status">{{ saved ? '已保存' : '' }}</output>
    </template>
  </SgoForm>
</template>
`,tt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker, SgoRadioGroup, SgoRadio, type SgoSize } from '../../src'
const value = ref<string | null>('2026-12-14')
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

<template>
  <div style="width: 100%">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(text, key) in sizes" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  </div>
  <SgoDatePicker v-model="value" aria-label="日期选择" :size="size" />
</template>
`,nt=`<script setup lang="ts">
import { SgoDatePicker } from '../../src'
<\/script>
<template>
  <label>
    只读
    <SgoDatePicker readonly model-value="2026-12-14" />
  </label>
  <label>
    禁用
    <SgoDatePicker disabled model-value="2026-12-14" />
  </label>
</template>
`,rt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDatePicker } from '../../src'
const value = ref<string | null>('2026-12-14')
<\/script>

<template>
  <SgoDatePicker
    v-model="value"
    aria-label="日期选择"
    :first-day-of-week="0"
    :disabled-date="(d) => [0, 6].includes(d.getDay())"
  />
</template>
`,it=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDateTimePicker } from '../../src'
const value = ref<string | null>(null)
<\/script>

<template>
  <SgoDateTimePicker v-model="value" aria-label="日期时间选择" />
  <output>{{ value ?? '尚未选择' }}</output>
</template>
`,at=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDateTimePicker, SgoButton } from '../../src'
const open = ref(false)
<\/script>
<template>
  <SgoButton @click="open = true">打开面板</SgoButton>
  <SgoDateTimePicker v-model:open="open" placement="topRight" :show-now="false" :allow-clear="false" aria-label="预约时间" />
  <output>{{ open ? '已展开' : '已关闭' }}</output>
</template>
`,ot=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDateTimePicker } from '../../src'
const value = ref<string | null>('2026-12-14 09:30:00')
<\/script>

<template>
  <SgoDateTimePicker
    v-model="value"
    aria-label="日期时间选择"
    min="2026-12-14 09:00:00"
    max="2026-12-15 17:30:00"
  />
</template>
`,st=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoDateTimePicker } from '../../src'
const value = ref<string | null>('2026-12-14 09:30')
<\/script>

<template>
  <SgoDateTimePicker v-model="value" aria-label="日期时间选择" :show-seconds="false" :minute-step="30" :disabled-hours="()=>[12,13]" :format="v=>v.replaceAll('-', '/')">
    <template #shortcuts="{pick}">
      <SgoButton variant="text" @click="pick('2026-12-14 14:00')">14 日下午首场</SgoButton>
    </template>
  </SgoDateTimePicker>
</template>
`,ct=`<script setup lang="ts">
import { SgoDateTimePicker } from '../../src'
import { ref } from 'vue'
const period = ref<string[] | null>(['2026-12-14 09:00', '2026-12-16 18:00'])
<\/script>
<template>
  <SgoDateTimePicker
    v-model="period"
    mode="range"
    :show-seconds="false"
    :minute-step="15"
    aria-label="活动起止时间"
  />
</template>
`,lt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDateTimePicker, SgoRadioGroup, SgoRadio, type SgoSize } from '../../src'
const value = ref<string | null>('2026-12-14 09:30:00')
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

<template>
  <div style="width: 100%">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(text, key) in sizes" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  </div>
  <SgoDateTimePicker v-model="value" aria-label="日期时间选择" :size="size" />
</template>
`,ut=`<script setup lang="ts">
import { SgoDescriptions } from '../../src'
<\/script>
<template>
  <SgoDescriptions title="项目详情" :items="[{label:'项目',children:'春季上新'},{label:'团队',children:'设计组'},{label:'待办',children:0}]" />
</template>
`,dt=`<script setup lang="ts">
import { SgoDescriptions } from '../../src'
<\/script>
<template>
  <SgoDescriptions bordered layout="vertical" :column="2" :items="[{label:'记录',children:'SG-1024'},{label:'回放链接',children:null},{label:'项目地点',children:'上海市徐汇区漕溪北路',span:2}]" />
</template>
`,ft=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDialog, SgoButton } from '../../src'
const visible = ref(false)
const published = ref(false)
<\/script>

<template>
  <SgoButton @click="visible = true">发布</SgoButton>
  <SgoDialog v-model:open="visible" destroy-on-hidden title="确认发布" confirm-text="发布" @confirm="published = true">
    发布后所有成员都能看到这篇文章。
  </SgoDialog>
  <output>{{ published ? '已发布' : '草稿' }}</output>
</template>
`,pt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDialog, SgoButton, SgoInput } from '../../src'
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
  if (name === '运营组') {
    error.value = '名称已被使用，请换一个名称'
    return false
  }
  saved.value = name
  return true
}
<\/script>

<template>
  <SgoButton
    @click="draft = saved; error = ''; visible = true"
    >修改名称</SgoButton
  >
  <output>{{ saved }}</output>
  <SgoDialog v-model="visible" title="修改名称" footer confirm-text="保存" :before-close="check">
    <p>团队名称不能重复。输入「运营组」可预览重名提示。</p>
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
`,mt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDialog, SgoButton } from '../../src'

const visible = ref(false)
const rules = [
  ['文件格式', '上传 UTF-8 编码的 CSV 文件。第一行保留模板中的列名，每行填写一位成员。'],
  ['成员姓名', '姓名为必填项，导入时会自动去除首尾空格。'],
  ['登录邮箱', '每位成员使用独立邮箱。同一邮箱出现多次时，请先合并重复记录。'],
  ['所属部门', '使用完整部门路径，例如「设计部 / 品牌组」。请提前创建对应部门。'],
  ['访问权限', '未指定角色的成员将以访客身份加入。管理员权限需要单独授予。'],
  ['错误处理', '校验失败的行不会写入通讯录。下载错误清单，修正后重新上传这些行。'],
]
<\/script>

<template>
  <SgoButton @click="visible = true">查看导入规则</SgoButton>
  <SgoDialog v-model="visible" title="成员导入规则" :height="360" :close-on-click-modal="false">
    <section v-for="[title, text] in rules" :key="title">
      <strong>{{ title }}</strong>
      <p>{{ text }}</p>
    </section>
    <template #footer="{ close }">
      <SgoButton type="primary" @click="close('confirm')">我知道了</SgoButton>
    </template>
  </SgoDialog>
</template>

<style scoped>
p { margin: 4px 0 16px; color: var(--sgo-color-text-secondary) }
</style>
`,ht=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoDialog, SgoInput } from '../../src'

const editing = ref(false)
const confirming = ref(false)
const defaultName = '我的项目'
const name = ref('设计规范')
const draft = ref(name.value)

function edit() {
  draft.value = name.value
  editing.value = true
}
<\/script>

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
`,gt=`<script setup lang="ts">
import { SgoDivider } from '../../src'
<\/script>

<template>
  <div style="width: 100%">基本信息<SgoDivider />联系方式</div>
</template>
`,_t=`<script setup lang="ts">
import { SgoDivider } from '../../src'
<\/script>

<template>
  <SgoDivider color="var(--sgo-color-primary)" :thickness="2" length="80%" style="margin-block:1rem">已阅读</SgoDivider>
</template>
`,vt=`<script setup lang="ts">
import { SgoDivider } from '../../src'
<\/script>

<template>
  <div style="width: 100%">
    <SgoDivider title-placement="start">基本信息</SgoDivider>
    <SgoDivider dashed plain>更多设置</SgoDivider>
    <SgoDivider title-placement="end" variant="dotted">结束</SgoDivider>
  </div>
</template>
`,yt=`<script setup lang="ts">
import { SgoDivider } from '../../src'
<\/script>

<template>
  <div>设计规范<SgoDivider vertical />PDF<SgoDivider vertical />2.4 MB</div>
</template>
`,bt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoDrawer, SgoForm, SgoFormItem, SgoTable, SgoTreeSelect } from '../../src'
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
<\/script>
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
`,xt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDrawer, SgoButton } from '../../src'
const visible = ref(false)
<\/script>

<template>
  <SgoButton @click="visible = true">查看记录</SgoButton>
  <SgoDrawer v-model="visible" title="记录详情"> 记录编号 SG-2026-08<br />状态 · 进行中 </SgoDrawer>
</template>
`,St=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDrawer, SgoButton, SgoInput } from '../../src'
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
<\/script>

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
`,Ct=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDrawer, SgoButton } from '../../src'

const visible = ref(false)
const channels = ['官网', '小程序', '门店', '展会']
const assets = ['主视觉', '横幅', '海报', '邀请函', '产品手册', '展示视频']
const files = channels.flatMap(channel => assets.map(asset => channel + ' · ' + asset))
<\/script>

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
`,wt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDrawer, SgoButton } from '../../src'
import { computed } from 'vue'
const sides = ['left', 'right', 'top', 'bottom'] as const
const side = ref<(typeof sides)[number]>('left')
const horizontal = computed(() => side.value === 'left' || side.value === 'right')
const visible = ref(false)
<\/script>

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
`,Tt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDropdown } from '../../src'
const items = [
  { label: '编辑', value: 'edit' },
  { label: '复制', value: 'copy' },
  { label: '删除', value: 'delete', danger: true, divided: true },
]
const action = ref('尚未选择')
<\/script>

<template>
  <SgoDropdown :items="items" @select="(_, item) => (action = item.label)" />
  <output>{{ action }}</output>
</template>
`,Et=`<script setup lang="ts">
import { ref } from 'vue'
import { Archive, Copy, Download, PencilLine, Trash2 } from '@lucide/vue'
import { SgoDropdown } from '../../src'

const items = [
  { group: '项目', label: '编辑名称', value: 'rename', icon: PencilLine },
  { label: '复制链接', value: 'copy', icon: Copy, shortcut: '⌘C' },
  { group: '导出', label: '下载 CSV', value: 'csv', icon: Download },
  { label: '归档项目', value: 'archive', icon: Archive, divided: true },
  { label: '删除项目', value: 'delete', icon: Trash2, danger: true },
]
const action = ref('选择操作')
<\/script>

<template>
  <SgoDropdown :items="items" label="更多操作" @select="(_, item) => (action = item.label)">
    更多操作
    <template #item="{ item }">
      <span class="item-copy"><span>{{ item.label }}</span><small v-if="item.value === 'delete'">删除后无法撤销</small></span>
    </template>
  </SgoDropdown>
  <output role="status">{{ action }}</output>
</template>

<style scoped>
.item-copy{display:grid;gap:.12rem}
.item-copy small{color:var(--sgo-color-text-secondary);font-size:.82em}
</style>
`,Dt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoDropdown } from '../../src'
const open=ref(false)
const items = [
  { label: '编辑', value: 'edit' },
  { label: '复制', value: 'copy', disabled: true },
  { label: '删除', value: 'delete', danger: true, divided: true },
]
<\/script>

<template>
  <SgoDropdown :trigger="['hover','click','contextMenu']" v-model:open="open" :mouse-enter-delay="0.2" placement="bottomLeft" :items="items">悬停、点击或右键打开</SgoDropdown>
  <SgoDropdown disabled :items="items">没有权限</SgoDropdown>
</template>
`,Ot=`<script setup lang="ts">
import { SgoDropdown } from '../../src'
import { ref } from 'vue'
const result = ref('')
const items = [
  { label: '复制', value: 'copy' },
  { label: '归档', value: 'archive' },
]
<\/script>
<template>
  <SgoDropdown
    label="更多操作"
    :items="items"
    :bordered="false"
    :panel-bordered="false"
    @select="(_, item) => (result = item.label)"
  />
  <output>{{ result }}</output>
</template>
`,kt=`<script setup lang="ts">
import { SgoEmpty } from '../../src'
<\/script>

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
`,At=`<script setup lang="ts">
import { Bookmark } from '@lucide/vue'
import { SgoEmpty } from '../../src'
<\/script>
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
`,jt=`<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, SearchX } from '@lucide/vue'
import { SgoEmpty, SgoInput } from '../../src'
const query = ref('报表')
const projects = ['设计规范', '开发手册', '产品路线图']
const results = computed(() => projects.filter((name) => name.includes(query.value.trim())))
<\/script>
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
`,Mt=`<script setup lang="ts">
import { SgoEmpty } from '../../src'
<\/script>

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
`,Nt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoEmpty, type SgoSize } from '../../src'
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>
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
`,Pt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoLoading } from '../../src'
const data = ref({name:''})
async function check(value: unknown) {
  await new Promise(resolve => setTimeout(resolve, 600))
  return value === 'admin' ? '用户名已存在' : true
}
<\/script>

<template>
  <SgoForm :model="data">
    <SgoFormItem label="用户名" prop="name" v-slot="{ validating }" required :rules="{validator: check}"
      :error="data.name === 'root' ? '系统保留名称' : ''">
      <SgoInput v-model="data.name" clearable :aria-busy="validating" />
      <SgoLoading :loading="validating" :delay="200" text="正在检查用户名" />
    </SgoFormItem>
  </SgoForm>
</template>
`,Ft=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const data = ref({email:'',code:''})
const saved = ref(false)
<\/script>

<template>
  <SgoForm :model="data" @submit="saved = true" @reset="saved = false" @input="saved = false">
    <SgoFormItem label="邮箱" prop="email" required>
      <SgoInput v-model="data.email" type="email" placeholder="name@example.com" />
    </SgoFormItem>
    <SgoFormItem label="编号" prop="code" help="输入 4 位数字，可保留开头的 0" :rules="{pattern:/^[0-9]{4}$/, message:'请输入四位数字'}" required>
      <SgoInput v-model="data.code" type="number" :maxlength="4" />
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">保存</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output aria-live="polite">{{ saved ? '校验通过' : '' }}</output>
    </template>
  </SgoForm>
</template>
`,It=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const data = ref({ name: '', email: '' })
const form = ref<InstanceType<typeof SgoForm>>()
const keys = ['name', 'email']
<\/script>
<template>
  <SgoForm
    :model="data"
    ref="form"
    :rules="{ name: { required: true }, email: { required: true } }"
    status-icon
    ><SgoFormItem prop="name" label="姓名"><SgoInput v-model="data.name" /></SgoFormItem
    ><SgoFormItem prop="email" label="联系邮箱"><SgoInput v-model="data.email" type="email" /></SgoFormItem
    ><template #actions
      ><SgoButton @click="form?.validate(keys)">检查联系方式</SgoButton
      ><SgoButton @click="form?.clearValidate(keys)">清除提示</SgoButton
      ><SgoButton @click="form?.resetFields(keys)">恢复初值</SgoButton></template
    ></SgoForm
  >
</template>
`,Lt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const data=ref({email:'',confirm:''})
const form=ref<InstanceType<typeof SgoForm>>()
const match=(value:unknown)=>value===data.value.email || '两次输入不一致'
<\/script>

<template>
  <SgoForm ref="form" :model="data">
    <SgoFormItem prop="email" label="邮箱" required>
      <SgoInput v-model="data.email" type="email"/>
    </SgoFormItem>
    <SgoFormItem prop="confirm" label="确认邮箱" required :dependencies="['email']" :rules="{validator:match}">
      <SgoInput v-model="data.confirm" />
    </SgoFormItem>
    <template #actions>
      <SgoButton @click="form?.validate('confirm')">检查确认项</SgoButton>
      <SgoButton @click="form?.resetFields('confirm')">重置确认项</SgoButton>
    </template>
  </SgoForm>
</template>
`,Rt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
let next=1
const message=ref('')
const data=ref({people:[{id:0,email:''}]})
<\/script>

<template>
  <SgoForm :model="data" @submit="message='校验通过'" @input="message=''">
    <SgoFormItem v-for="(person,i) in data.people" :key="person.id" :prop="'people.'+i+'.email'" :label="'联系人 '+(i+1)" required>
      <SgoInput v-model="person.email" type="email" placeholder="联系邮箱" />
      <SgoButton variant="text" v-if="data.people.length>1" @click="data.people.splice(i,1);message=''">移除</SgoButton>
    </SgoFormItem>
    <template #actions>
      <SgoButton @click="data.people.push({id:next++,email:''});message=''">添加联系人</SgoButton>
      <SgoButton html-type="submit">验证</SgoButton>
      <output>{{message}}</output>
    </template>
  </SgoForm>
</template>
`,zt=`<script setup lang="ts">
import { reactive } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const model = reactive({ contact:{name:''} })
const initial = { contact:{name:'林溪'} }
<\/script>
<template>
  <SgoForm :model="model" :initial-values="initial">
    <SgoFormItem label="联系人" prop="contact.name">
      <SgoInput v-model="model.contact.name" />
    </SgoFormItem>
    <template #actions><SgoButton html-type="reset">恢复初始值</SgoButton></template>
  </SgoForm>
</template>
`,Bt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '林溪', email: 'lin@example.com' })
const locked = ref(true)
<\/script>
<template>
  <SgoSwitch v-model="locked">禁用表单</SgoSwitch
  ><SgoForm :model="data" :disabled="locked"
    ><SgoFormItem prop="name" label="姓名"><SgoInput v-model="data.name" /></SgoFormItem
    ><SgoFormItem :disabled="false" prop="email" label="联系邮箱"
      ><SgoInput v-model="data.email" type="email" /></SgoFormItem
  ></SgoForm>
</template>
`,Vt=`<script setup lang="ts">
import { reactive, ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoSwitch } from '../../src'
const model = reactive({ name:'设计组', code:'D01', note:'' })
const show = ref(true)
<\/script>
<template>
  <SgoForm :model="model" layout="horizontal" colon validate-trigger="blur" label-align="right" variant="filled" :required-mark="false" scroll-to-first-error>
    <SgoFormItem label="名称" prop="name" required><SgoInput v-model="model.name" /></SgoFormItem>
    <SgoFormItem label="编号" prop="code" :colon="false" validate-trigger="change" :rules="{min:3,message:'编号至少三位'}"><SgoInput v-model="model.code" variant="outlined" /></SgoFormItem>
    <SgoFormItem label="添加备注"><SgoSwitch v-model="show" aria-label="添加备注" /></SgoFormItem>
    <SgoFormItem label="备注" prop="note" :hidden="!show"><SgoInput v-model="model.note" /></SgoFormItem>
  </SgoForm>
</template>
`,Ht=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoRow, SgoCol, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '林溪', email: 'lin@example.com' })
<\/script>
<template>
  <SgoForm :model="data"
    ><SgoRow :gutter="16"
      ><SgoCol :span="24" :md="12"
        ><SgoFormItem prop="name" label="姓名"
          ><SgoInput width="100%" v-model="data.name" /></SgoFormItem></SgoCol
      ><SgoCol :span="24" :md="12"
        ><SgoFormItem prop="email" label="联系邮箱"
          ><SgoInput width="100%" v-model="data.email" type="email" /></SgoFormItem></SgoCol></SgoRow
  ></SgoForm>
</template>
`,Ut=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const data = ref({ name: '' })
const keyword = ref('')
const projects = ['设计规范', '设计评审', '产品路线图']
<\/script>
<template>
  <SgoForm :model="data" inline @submit="keyword = data.name.trim()" @reset="keyword = ''"
    ><SgoFormItem prop="name"
      ><SgoInput v-model="data.name" aria-label="项目名称" placeholder="项目名称" clearable /></SgoFormItem
    ><template #actions
      ><SgoButton html-type="submit" color="primary" variant="solid">查询</SgoButton
      ><SgoButton html-type="reset">重置</SgoButton></template
    ></SgoForm
  ><output aria-live="polite">{{
    projects.filter((item) => item.includes(keyword)).join('、') || '暂无匹配项目'
  }}</output>
</template>
`,Wt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSpaceCompact, SgoButton, SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '林溪', email: 'lin@example.com' })
const options = { top: '顶部', left: '左对齐', right: '右对齐' }
const mode = ref<keyof typeof options>('top')
<\/script>
<template>
  <SgoSpaceCompact aria-label="标签位置"
    ><SgoButton
      v-for="(text, key) in options"
      :key="key"
      :color="key === mode ? 'primary' : 'default'" :variant="key === mode ? 'solid' : 'outlined'"
      :aria-pressed="mode === key"
      @click="mode = key"
      >{{ text }}</SgoButton
    ></SgoSpaceCompact
  ><SgoForm :model="data" :label-position="mode" label-width="auto"
    ><SgoFormItem prop="name" label="姓名"><SgoInput v-model="data.name" /></SgoFormItem
    ><SgoFormItem prop="email" label="联系邮箱"><SgoInput v-model="data.email" type="email" /></SgoFormItem
  ></SgoForm>
</template>
`,Gt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const data = ref({ names: ['林溪', '陈晨', '陆远', ''] })
const form = ref<InstanceType<typeof SgoForm>>()
const message = ref('')
<\/script>
<template>
  <SgoForm :model="data" ref="form" scroll-to-error @submit="message = '全部通过'" @input="message = ''"
    ><div style="max-height: 10rem; overflow: auto; display: grid; gap: 1rem">
      <SgoFormItem
        v-for="(_, i) in data.names"
        :key="i"
        :prop="'names.' + i"
        :label="'成员 ' + (i + 1)"
        required
        ><SgoInput v-model="data.names[i]"
      /></SgoFormItem>
    </div>
    <template #actions
      ><SgoButton html-type="submit" color="primary" variant="solid">检查成员</SgoButton
      ><SgoButton @click="form?.scrollToField('names.0')">回到首项</SgoButton
      ><output role="status">{{ message }}</output></template
    ></SgoForm
  >
</template>
`,Kt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const data = ref({ name: '' })
const check = (value: unknown) => /^SG-\\d{4}$/.test(String(value)) || '请输入有效代号，例如 SG-2026'
<\/script>
<template>
  <SgoForm :model="data" status-icon
    ><SgoFormItem
      label="项目代号"
      prop="name"
      :rules="{ trigger: 'submit', validator: check }"
      help="以 SG- 开头，后接四位数字"
      ><SgoInput v-model="data.name" placeholder="SG-2026" /></SgoFormItem
    ><template #actions><SgoButton html-type="submit">检查格式</SgoButton></template></SgoForm
  >
</template>
`,qt=`<script setup lang="ts">
import { ref, watch } from 'vue'
import { SgoButton, SgoForm, SgoFormItem, SgoInput, SgoInputNumber, SgoRadioGroup, SgoSelect, SgoSwitch } from '../../src'

const data = ref({name:'', room:null as number | null, access:'team', days:7, notify:true})
const saved = ref('')
watch(data, () => { saved.value = '' }, { deep: true })
const rooms = [{label:'设计组',value:0},{label:'开发组',value:1},{label:'测试组',value:2}]
const access = [{label:'仅自己',value:'private'},{label:'团队',value:'team'}]
<\/script>
<template>
  <SgoForm :model="data" label-position="right" :label-width="96"
    @submit="saved = data.name" @reset="saved = ''">
    <SgoFormItem label="项目名称" prop="name" required help="最多 24 个字符">
      <SgoInput v-model.trim="data.name" :maxlength="24" placeholder="输入项目名称" />
    </SgoFormItem>
    <SgoFormItem label="分组" prop="room" required>
      <SgoSelect v-model="data.room" :options="rooms" clearable searchable />
    </SgoFormItem>
    <SgoFormItem label="可见范围" prop="access">
      <SgoRadioGroup v-model="data.access" :options="access" />
    </SgoFormItem>
    <SgoFormItem label="保留天数" prop="days" required help="允许 1 到 30 天">
      <SgoInputNumber v-model="data.days" :min="1" :max="30" />
    </SgoFormItem>
    <SgoFormItem label="变更提醒" prop="notify">
      <SgoSwitch v-model="data.notify">接收变更提醒</SgoSwitch>
    </SgoFormItem>
    <template #actions>
      <SgoButton color="primary" variant="solid" html-type="submit">保存项目</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output aria-live="polite">{{saved ? '已保存「'+saved+'」' : ''}}</output>
    </template>
  </SgoForm>
</template>
`,Jt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ email: '' })
const notify = ref(false)
<\/script>
<template>
  <SgoSwitch v-model="notify">接收邮件通知</SgoSwitch
  ><SgoForm :model="data" validate-on-rule-change
    ><SgoFormItem :required="notify" prop="email" label="联系邮箱"
      ><SgoInput v-model="data.email" type="email" /></SgoFormItem
  ></SgoForm>
</template>
`,Yt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSpaceCompact, SgoButton, SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '林溪', email: 'lin@example.com' })
const options = { small: '小号', medium: '中号', large: '大号' }
const mode = ref<keyof typeof options>('medium')
<\/script>
<template>
  <SgoSpaceCompact aria-label="尺寸"
    ><SgoButton
      v-for="(text, key) in options"
      :key="key"
      :color="key === mode ? 'primary' : 'default'" :variant="key === mode ? 'solid' : 'outlined'"
      :aria-pressed="mode === key"
      @click="mode = key"
      >{{ text }}</SgoButton
    ></SgoSpaceCompact
  ><SgoForm :model="data" :size="mode"
    ><SgoFormItem prop="name" label="姓名"><SgoInput v-model="data.name" /></SgoFormItem
    ><SgoFormItem prop="email" label="联系邮箱"><SgoInput v-model="data.email" type="email" /></SgoFormItem
  ></SgoForm>
</template>
`,Xt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const data = ref({ name: '' })
<\/script>
<template>
  <SgoForm :model="data" status-icon
    ><SgoFormItem
      prop="name"
      label="简称"
      :rules="[
        { required: true, trigger: 'blur', message: '请填写简称' },
        { min: 2, max: 6, trigger: ['change', 'blur'], message: '请输入 2 至 6 个字符' },
      ]"
      ><SgoInput v-model="data.name" /></SgoFormItem
    ><template #actions><SgoButton html-type="submit">校验全部规则</SgoButton></template></SgoForm
  >
</template>
`,Zt=`<script setup lang="ts">
import { ref, watch } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const data = ref({ name: 'OLD' })
const error = ref('')
const accepted = ref(false)
watch(
  () => data.value.name,
  () => {
    accepted.value = false
    error.value = ''
  },
)
function verify() {
  accepted.value = data.value.name === 'TEAM'
  error.value = accepted.value ? '' : '邀请码无效，请使用 TEAM'
}
<\/script>
<template>
  <SgoForm style="max-width: 22rem" :model="data" @submit="verify">
    <SgoFormItem prop="name" label="邀请代码" :error="error">
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">核验邀请码</SgoButton>
      <output role="status">{{ accepted ? '核验通过' : '' }}</output>
    </template>
  </SgoForm>
</template>
`,Qt=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '' })
async function check(value: unknown) {
  await new Promise((resolve) => setTimeout(resolve, 850))
  return value !== 'admin' || '该账号已被使用'
}
<\/script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem
      prop="name"
      label="账号"
      status-icon
      required
      :rules="{ validator: check }"
      v-slot="{ status }"
    >
      <SgoInput width="100%" v-model="data.name" clearable placeholder="输入账号" />
      <small v-if="status !== 'error'" role="status">
        {{
          status === 'validating'
            ? '正在检查账号…'
            : status === 'success'
              ? '账号可用'
              : '输入 admin 查看占用提示'
        }}
      </small>
    </SgoFormItem>
  </SgoForm>
</template>
`,$t=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '' })
<\/script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem prop="name" label="显示名称" help="用于团队成员列表">
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
  </SgoForm>
</template>
`,en=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '', first: '' })
<\/script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem group label="联系人">
      <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; width: 100%">
        <SgoInput v-model="data.name" aria-label="姓" placeholder="姓" width="100%" />
        <SgoInput v-model="data.first" aria-label="名" placeholder="名" width="100%" />
      </div>
    </SgoFormItem>
  </SgoForm>
</template>
`,tn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '' })
<\/script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem prop="name" label="项目名" :rules="{ min: 3, message: '至少输入三个字符' }">
      <SgoInput width="100%" v-model="data.name" clearable />
      <template #help>已输入 {{ data.name.length }} 个字符</template>
    </SgoFormItem>
  </SgoForm>
</template>
`,nn=`<script setup lang="ts">
import { CircleQuestionMark } from '@lucide/vue'
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoTooltip } from '../../src'
const data = ref({ name: '' })
<\/script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem prop="name">
      <template #label>
        <span class="label-row">
          <span>别名</span>
          <SgoTooltip content="仅对团队成员可见">
            <span class="hint" role="img" tabindex="0" aria-label="别名可见范围" @click.stop.prevent>
              <CircleQuestionMark size="1em" aria-hidden="true" />
            </span>
          </SgoTooltip>
        </span>
      </template>
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
  </SgoForm>
</template>

<style scoped>
.label-row {
  display: inline-flex;
  align-items: center;
  gap: 0.2em;
}
.label-row .sgo-tooltip {
  display: flex;
}
.hint {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.35em;
  height: 1.35em;
  color: var(--sgo-color-text-secondary);
  cursor: default;
}
.hint:is(:hover, :focus-visible) {
  color: var(--sgo-color-primary);
}
</style>
`,rn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoButton, SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '' })
const options = { left: '左侧', right: '右侧', hidden: '隐藏' }
const mode = ref<keyof typeof options>('left')
const valid = ref(false)
<\/script>
<template>
  <div style="width: 100%">
    <SgoRadioGroup v-model="mode" variant="button" button-style="solid" size="medium" aria-label="必填标记位置">
      <SgoRadio v-for="(text, key) in options" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  </div>
  <SgoForm style="max-width: 22rem" :model="data" @input="valid = false" @submit="valid = true">
    <SgoFormItem prop="name" label="显示名称" :required-position="mode" required>
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">验证</SgoButton>
      <output role="status">{{ valid ? '校验通过' : '' }}</output>
    </template>
  </SgoForm>
</template>
`,an=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const data = ref({ name: '' })
const valid = ref(false)
<\/script>
<template>
  <SgoForm style="max-width: 22rem" :model="data" @input="valid = false" @submit="valid = true">
    <SgoFormItem prop="name" label="负责人" required>
      <SgoInput width="100%" v-model="data.name" clearable />
      <template #error="{ message }">{{ message }}，请填写负责人姓名</template>
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">验证</SgoButton>
      <output role="status">{{ valid ? '校验通过' : '' }}</output>
    </template>
  </SgoForm>
</template>
`,on=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from '../../src'
const data = ref({ name: '林溪' })
const field = ref<InstanceType<typeof SgoFormItem>>()
<\/script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem prop="name" label="显示名称" ref="field" required status-icon help="初始值为林溪">
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
    <template #actions>
      <SgoButton @click="field?.validate()">校验</SgoButton>
      <SgoButton @click="field?.focus()">聚焦</SgoButton>
      <SgoButton @click="field?.resetField()">恢复初值</SgoButton>
    </template>
  </SgoForm>
</template>
`,sn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '林溪', note: '可编辑' })
const sizes = { small: '小号', medium: '中号', large: '大号' }
const size = ref<keyof typeof sizes>('medium')
<\/script>
<template>
  <div style="width: 100%">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="备注尺寸">
      <SgoRadio v-for="(text, key) in sizes" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  </div>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem prop="name" label="显示名称" disabled>
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
    <SgoFormItem prop="note" label="备注" :size="size">
      <SgoInput width="100%" v-model="data.note" />
    </SgoFormItem>
  </SgoForm>
</template>
`,cn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInput } from '../../src'
const data = ref({ name: '林溪', bio: '', team: '设计组' })
<\/script>
<template>
  <SgoForm style="max-width: 32rem" :model="data" label-position="right">
    <SgoFormItem prop="team" label="所属团队"><SgoInput width="100%" v-model="data.team" /></SgoFormItem>
    <SgoFormItem prop="name" label="显示名称" label-position="left" label-width="7rem">
      <SgoInput width="100%" v-model="data.name" clearable />
    </SgoFormItem>
    <SgoFormItem prop="bio" label="个人简介" label-position="top">
      <SgoInput width="100%" v-model="data.bio" type="textarea" />
    </SgoFormItem>
  </SgoForm>
</template>
`,ln=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoSwitch, SgoInput } from '../../src'
const data = ref({ notify: true, email: 'lin@example.com' })
<\/script>
<template>
  <SgoForm style="max-width: 22rem" :model="data">
    <SgoFormItem><SgoSwitch v-model="data.notify">接收项目更新</SgoSwitch></SgoFormItem>
    <SgoFormItem v-if="data.notify" prop="email" label="接收邮箱">
      <SgoInput width="100%" type="email" v-model="data.email" />
    </SgoFormItem>
  </SgoForm>
</template>
`,un=`<script setup lang="ts">
import { SgoIcon } from '../../src'
<\/script>
<template>
  <SgoIcon :size="32" color="var(--sgo-color-primary)" label="图层">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
      <path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" />
    </svg>
  </SgoIcon>
  <SgoIcon size="2rem" color="var(--sgo-color-success)" label="统计">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 12h4v9H3zm7-9h4v18h-4zm7 5h4v13h-4z" /></svg>
  </SgoIcon>
</template>
`,dn=`<script setup lang="ts">
import { Search, Bell, CalendarDays, Folder } from '@lucide/vue'
import { SgoIcon } from '../../src'
<\/script>
<template>
  <span
    v-for="(icon, name) in { 搜索: Search, 通知: Bell, 日历: CalendarDays, 文件: Folder }"
    :key="name"
    class="entry"
  >
    <SgoIcon :icon="icon" :size="20" />{{ name }}
  </span>
</template>
<style scoped>
.entry {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}
</style>
`,fn=`<script setup lang="ts">
import { CornerUpRight, LoaderCircle } from '@lucide/vue'
import { SgoIcon } from '../../src'
<\/script>
<template>
  <SgoIcon :icon="CornerUpRight" size="large" label="向右转" />
  <SgoIcon :icon="CornerUpRight" size="large" flip="horizontal" label="向左转" />
  <SgoIcon :icon="CornerUpRight" size="large" :rotate="90" label="向下转" />
  <span role="status"><SgoIcon :icon="LoaderCircle" spin color="var(--sgo-color-primary)" /> 正在同步</span>
</template>
`,pn=`<script setup lang="ts">
import { Search, Bell, Settings2 } from '@lucide/vue'
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoIcon, type SgoSize } from '../../src'
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>
<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="图标尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoIcon :size="size"><Search /></SgoIcon>
      <SgoIcon :size="size"><Bell /></SgoIcon>
      <SgoIcon :size="size"><Settings2 /></SgoIcon>
    </div>
  </div>
</template>
<style scoped>
.size-demo {
  display: grid;
  gap: 1rem;
}
.sample {
  display: flex;
  align-items: center;
  gap: 1rem;
}
</style>
`,mn=`<script setup lang="ts">
import { Folder, FolderOpen, File, CircleHelp } from '@lucide/vue'
import { SgoIcon, SgoConfigProvider } from '../../src'
const icons = { folder: Folder, file: File }
<\/script>
<template>
  <SgoConfigProvider :icons="icons" class="library">
    <span><SgoIcon name="folder" /> 项目目录</span>
    <SgoConfigProvider :icons="{ folder: FolderOpen }">
      <span><SgoIcon name="folder" status="primary" /> 已展开目录</span>
      <span><SgoIcon name="file" /> 继承文件图标</span>
    </SgoConfigProvider>
    <span
      ><SgoIcon name="unknown"
        ><template #fallback><CircleHelp /></template
      ></SgoIcon>
      未知类型</span
    >
  </SgoConfigProvider>
</template>
<style scoped>
.library,
.library .sgo-provider {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  font-size: 0.875rem;
}
.library span {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
}
</style>
`,hn=`<script setup lang="ts">
import { useId } from 'vue'
import { SgoIcon } from '../../src'
const id = useId() + '-bookmark'
<\/script>
<template>
  <svg width="0" height="0" aria-hidden="true" style="position: absolute">
    <symbol :id="id" viewBox="0 0 24 24"><path d="M5 3h14v18l-7-4-7 4z" /></symbol>
  </svg>
  <SgoIcon :symbol="id" status="primary" size="large" label="书签" />
  <SgoIcon :symbol="id" status="success" size="large" label="已归档" />
</template>
`,gn=`<script setup lang="ts">
import { PenLine } from '@lucide/vue'
import { SgoIcon } from '../../src'
<\/script>
<template>
  <span v-for="weight in [1, 1.5, 2, 2.5]" :key="weight" class="pen">
    <SgoIcon :icon="PenLine" :size="26" :stroke-width="weight" />{{ weight }}
  </span>
</template>
<style scoped>
.pen {
  display: inline-grid;
  justify-items: center;
  gap: 0.5rem;
  min-width: 3rem;
  color: var(--sgo-color-text);
  font-size: 0.8rem;
}
</style>
`,_n=`<script setup lang="ts">
import { CircleCheck, TriangleAlert, CircleX, Info } from '@lucide/vue'
import { SgoIcon } from '../../src'
const states = [
  ['success', CircleCheck, '已完成'],
  ['warning', TriangleAlert, '待检查'],
  ['danger', CircleX, '失败'],
  ['info', Info, '提示'],
] as const
<\/script>
<template>
  <span v-for="[type, icon, title] in states" :key="type" class="state">
    <SgoIcon :icon="icon" :status="type" />{{ title }}</span
  >
</template>
<style scoped>
.state {
  display: inline-flex;
  gap: 0.4em;
  align-items: center;
}
</style>
`,vn=`<script setup lang="ts">
import { ref } from 'vue'
import { Star } from '@lucide/vue'
import { SgoIcon, SgoButton, SgoTooltip } from '../../src'
const saved = ref(false)
<\/script>
<template>
  <SgoTooltip :content="saved ? '取消收藏' : '收藏'">
    <SgoButton
      aria-label="收藏"
      :aria-pressed="saved"
      :color="saved ? 'primary' : 'default'" :variant="saved ? 'solid' : 'outlined'"
      @click="saved = !saved"
    >
      <SgoIcon :size="18"><Star :fill="saved ? 'currentColor' : 'none'" /></SgoIcon>
    </SgoButton>
  </SgoTooltip>
  <output>{{ saved ? '已收藏' : '未收藏' }}</output>
</template>
`,yn=`<script setup lang="ts">
import { SgoImage } from '../../src'
<\/script>
<template><SgoImage :src="'./landscape-0.jpg'" alt="日落时的群山" width="18rem" height="11rem" /></template>
`,bn=`<script setup lang="ts">
import { SgoImage, SgoButton } from '../../src'
import { ref } from 'vue'
const src = ref('data:image/png;base64,AA==')
<\/script>
<template>
  <SgoImage
    src="data:image/png;base64,AA=="
    :fallback="'./landscape-2.jpg'"
    width="14rem"
    height="9rem"
    alt="备用图片"
  />
  <SgoImage :src="src" width="14rem" height="9rem" alt="日落">
    <template #error><SgoButton @click="src = './landscape-0.jpg'">加载可用图片</SgoButton></template>
  </SgoImage>
</template>
`,xn=`<script setup lang="ts">
import { SgoImage } from '../../src'
const fits = ['cover', 'contain', 'fill'] as const
<\/script>
<template>
  <div v-for="fit in fits" :key="fit">
    <SgoImage :src="'./landscape-1.jpg'" alt="远山" :fit="fit" :width="128" :height="128" />
    <div>{{ fit }}</div>
  </div>
</template>
`,Sn=`<script setup lang="ts">
import { SgoImage } from '../../src'
const images = ['./landscape-0.jpg', './landscape-1.jpg', './landscape-2.jpg']
<\/script>
<template>
  <SgoImage
    v-for="(src, i) in images"
    :key="src"
    :src="src"
    :alt="'山景 ' + (i + 1)"
    :preview-list="images"
    :initial-index="i"
    width="9rem"
    height="6rem"
  />
</template>
`,Cn=`<script setup lang="ts">
import { SgoImage } from '../../src'
<\/script>
<template>
  <div class="sgo-scroll-area" tabindex="0" style="height: 12rem; overflow: auto; display: grid; gap: 0.5rem">
    <SgoImage
      v-for="i in 3"
      :key="i"
      :src="'./landscape-' + (i - 1) + '.jpg'"
      alt="群山"
      lazy
      width="20rem"
      height="12rem"
    >
      <template #placeholder>正在载入山景</template>
    </SgoImage>
  </div>
</template>
`,wn=`<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { SgoButton, SgoImageCropper } from '../../src'

const result = ref('')
function clear() {
  if (result.value) URL.revokeObjectURL(result.value)
  result.value = ''
}
function preview(blob: Blob) {
  clear()
  result.value = URL.createObjectURL(blob)
}
onBeforeUnmount(clear)
<\/script>
<template>
  <div class="editor">
    <SgoImageCropper :src="'./landscape-2.jpg'" round :output-width="256" @crop="preview">
      <template #toolbar="{ crop, reset, enabled }">
        <SgoButton :disabled="!enabled" @click="reset">还原</SgoButton>
        <SgoButton color="primary" variant="solid" :disabled="!enabled" @click="crop">生成头像</SgoButton>
      </template>
    </SgoImageCropper>
    <a v-if="result" :href="result" download="crop.png">
      <img :src="result" alt="裁剪结果" />
      下载裁剪结果
    </a>
  </div>
</template>
<style scoped>
.editor {
  display: grid;
  justify-items: start;
  gap: 0.85rem;
  width: min(100%, 40rem);
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
}
a {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--sgo-color-primary);
  font-size: var(--sgo-font-size-md);
}
img {
  max-width: 10rem;
  max-height: 6rem;
}
</style>
`,Tn=`<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { SgoImageCropper } from '../../src'

const result = ref('')
function clear() {
  if (result.value) URL.revokeObjectURL(result.value)
  result.value = ''
}
function preview(blob: Blob) {
  clear()
  result.value = URL.createObjectURL(blob)
}
onBeforeUnmount(clear)
<\/script>
<template>
  <div class="editor">
    <SgoImageCropper :src="'./landscape-0.jpg'" @crop="preview" />
    <a v-if="result" :href="result" download="crop.png">
      <img :src="result" alt="裁剪结果" />
      下载裁剪结果
    </a>
  </div>
</template>
<style scoped>
.editor {
  display: grid;
  justify-items: start;
  gap: 0.85rem;
  width: min(100%, 40rem);
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
}
a {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--sgo-color-primary);
  font-size: var(--sgo-font-size-md);
}
img {
  max-width: 10rem;
  max-height: 6rem;
}
</style>
`,En=`<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { SgoImageCropper, SgoSegmented } from '../../src'
const ratio = ref(16 / 9)
const result = ref('')
function clear() {
  if (result.value) URL.revokeObjectURL(result.value)
  result.value = ''
}
function preview(blob: Blob) {
  clear()
  result.value = URL.createObjectURL(blob)
}
onBeforeUnmount(clear)
<\/script>
<template>
  <div class="editor">
    <SgoSegmented
      v-model="ratio"
      :options="[
        { label: '16:9', value: 16 / 9 },
        { label: '4:3', value: 4 / 3 },
        { label: '1:1', value: 1 },
      ]"
      @change="clear"
    />
    <SgoImageCropper
      :src="'./landscape-1.jpg'"
      :aspect-ratio="ratio"
      mime-type="image/jpeg"
      :output-width="640"
      @crop="preview"
    />
    <a v-if="result" :href="result" download="crop.jpg">
      <img :src="result" alt="裁剪结果" />
      下载裁剪结果
    </a>
  </div>
</template>
<style scoped>
.editor {
  display: grid;
  justify-items: start;
  gap: 0.85rem;
  width: min(100%, 40rem);
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
}
a {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--sgo-color-primary);
  font-size: var(--sgo-font-size-md);
}
img {
  max-width: 10rem;
  max-height: 6rem;
}
</style>
`,Dn=`<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { SgoImageCropper, SgoButton } from '../../src'
const input = ref<HTMLInputElement>()
const file = ref<File>()
function choose() {
  file.value = input.value?.files?.[0]
  if (input.value) input.value.value = ''
  clear()
}
const result = ref('')
function clear() {
  if (result.value) URL.revokeObjectURL(result.value)
  result.value = ''
}
function preview(blob: Blob) {
  clear()
  result.value = URL.createObjectURL(blob)
}
onBeforeUnmount(clear)
<\/script>
<template>
  <div class="editor">
    <input hidden ref="input" type="file" accept="image/jpeg,image/png,image/webp" @change="choose" />
    <SgoButton @click="input?.click()">{{ file ? '重新选择' : '选择本地图片' }}</SgoButton>
    <SgoImageCropper v-if="file" :src="file" @crop="preview" />
    <a v-if="result" :href="result" download="crop.png">
      <img :src="result" alt="裁剪结果" />
      下载裁剪结果
    </a>
  </div>
</template>
<style scoped>
.editor {
  display: grid;
  justify-items: start;
  gap: 0.85rem;
  width: min(100%, 40rem);
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
}
a {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--sgo-color-primary);
  font-size: var(--sgo-font-size-md);
}
img {
  max-width: 10rem;
  max-height: 6rem;
}
</style>
`,On=`<script setup lang="ts">
import { SgoButton, SgoImagePreview } from '../../src'
import { ref } from 'vue'
const visible = ref(false)
<\/script>
<template>
  <SgoButton @click="visible = true">预览原图</SgoButton>
  <SgoImagePreview v-model="visible" :images="['./landscape-0.jpg']" alt="日落时的群山" />
</template>
`,kn=`<script setup lang="ts">
import { SgoButton, SgoImagePreview } from '../../src'
import { ref } from 'vue'
const visible = ref(false),
  index = ref(1)
const images = ['./landscape-0.jpg', './landscape-1.jpg', './landscape-2.jpg']
const names = ['日落', '远山', '暮色']
<\/script>
<template>
  <SgoButton @click="visible = true">打开图集</SgoButton>
  <output>当前图片 · {{ names[index] }}</output>
  <SgoImagePreview v-model="visible" v-model:index="index" :images="images" :alt="names[index]" :loop="false">
    <template #caption>{{ names[index] }}</template>
  </SgoImagePreview>
</template>
`,An=`<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { SgoButton, SgoInfiniteScroll } from '../../src'
const loading = ref(false)
const finished = ref(false)
let timer: ReturnType<typeof setTimeout>
function load() {
  loading.value = true
  finished.value = false
  timer = setTimeout(() => {
    loading.value = false
    finished.value = true
  }, 900)
}
onUnmounted(() => clearTimeout(timer))
<\/script>

<template>
  <div class="messages">
    <SgoButton :disabled="loading" @click="load">刷新分组消息</SgoButton>
    <SgoInfiniteScroll empty :height="128" :loading="loading" :finished="finished"
      aria-label="未读分组消息" @load="load" />
  </div>
</template>
<style scoped>
.messages { width: 100%; display: grid; justify-items: start; gap: var(--sgo-spacing-md) }
</style>
`,jn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInfiniteScroll } from '../../src'
const count = ref(8)
const loading = ref(false)
const total = 32
async function load() {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 700))
  count.value = Math.min(count.value + 8, total)
  loading.value = false
}
<\/script>

<template>
  <div class="bar">
    <strong>下载记录</strong>
    <output class="chip">{{ '已加载 ' + count + ' / ' + total }}</output>
  </div>
  <SgoInfiniteScroll class="frame" aria-label="下载记录" :height="222" :distance="40"
    :loading="loading" :finished="count === total" @load="load">
    <div v-for="i in count" :key="i" class="row">
      <span class="num">#{{ String(i).padStart(2, '0') }}</span>
      报表 {{ i }}.pdf
      <small v-if="i % 8 === 1">第 {{ Math.ceil(i / 8) }} 页</small>
    </div>
    <template #finished><div class="note">已显示全部 {{ total }} 条记录</div></template>
  </SgoInfiniteScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;width:100%;gap:.625rem;font-size:.875rem;font-variant-numeric:tabular-nums}
.note{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:.75rem;color:var(--sgo-color-text-secondary);text-align:center}
.chip{border-radius:var(--sgo-border-radius);background:var(--sgo-color-primary-bg);padding:.25rem .55rem;font-size:.8125rem}
.num{color:var(--sgo-color-text-secondary);min-width:2.75rem}
small{margin-inline-start:auto;color:var(--sgo-color-text-secondary)}
</style>
`,Mn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInfiniteScroll, SgoButton, SgoLoading } from '../../src'
const list = ref<InstanceType<typeof SgoInfiniteScroll>>()
const count = ref(0)
const loading = ref(false)
async function load() {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 500))
  count.value += 3
  loading.value = false
}
<\/script>

<template>
  <div class="bar">
    <SgoButton :disabled="count > 0 || loading" @click="list?.check()">加载首屏</SgoButton>
    <output>已加载 {{ count / 3 }} 批</output>
  </div>
  <SgoInfiniteScroll ref="list" class="frame" aria-label="站内消息" :height="202" :immediate="false"
    :distance="0" :loading="loading" :finished="count >= 12" @load="load">
    <div v-if="!count && !loading" class="note">等待点击「加载首屏」</div>
    <div class="row" v-for="i in count" :key="i">站内消息 {{ i }}</div>
    <template #loading>
      <div class="note"><SgoLoading :text="'正在获取第 ' + (count / 3 + 1) + ' 批消息'" /></div>
    </template>
    <template #finished><div class="note">没有更多消息</div></template>
  </SgoInfiniteScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;width:100%;gap:.625rem;font-size:.875rem;font-variant-numeric:tabular-nums}
.note{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:.75rem;color:var(--sgo-color-text-secondary);text-align:center}
</style>
`,Nn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInfiniteScroll, SgoSwitch, SgoButton } from '../../src'
const list = ref<InstanceType<typeof SgoInfiniteScroll>>()
const paused = ref(true)
const count = ref(6)
const loading = ref(false)
async function load() {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 600))
  count.value += 6
  loading.value = false
}
function restart() {
  count.value = 6
  list.value?.reset()
}
<\/script>

<template>
  <div class="bar">
    <SgoSwitch v-model="paused">暂停加载</SgoSwitch>
    <SgoButton :disabled="loading" @click="restart">回到首批</SgoButton>
    <output>{{ count === 18 ? '全部完成' : paused ? '已暂停' : '自动加载已开启' }} · {{ count }} / 18</output>
  </div>
  <SgoInfiniteScroll ref="list" class="frame" aria-label="活动日志" :height="162" :distance="0"
    :disabled="paused" :loading="loading" :finished="count >= 18" @load="load">
    <div class="row" v-for="i in count" :key="i">活动日志 {{ i }}</div>
    <template #finished><div class="note">已到末尾</div></template>
  </SgoInfiniteScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;width:100%;gap:.625rem;font-size:.875rem;font-variant-numeric:tabular-nums}
.note{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:.75rem;color:var(--sgo-color-text-secondary);text-align:center}
</style>
`,Pn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInfiniteScroll } from '../../src'
const error = ref(false)
const loading = ref(false)
const count = ref(3)
let attempts = 0
async function load() {
  loading.value = true
  error.value = false
  await new Promise(resolve => setTimeout(resolve, 600))
  if (++attempts === 1) error.value = true
  else count.value += 3
  loading.value = false
}
<\/script>

<template>
  <SgoInfiniteScroll class="frame" aria-label="分组消息" :height="222"
    :error="error" :loading="loading" :finished="count === 6" @load="load">
    <div v-for="i in count" :key="i" class="row">分组消息 {{ i }}<small v-if="i > 3" class="chip">已补载</small></div>
    <template #finished><div class="note">全部 6 条消息已加载</div></template>
  </SgoInfiniteScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.note{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:.75rem;color:var(--sgo-color-text-secondary);text-align:center}
.chip{border-radius:var(--sgo-border-radius);background:var(--sgo-color-primary-bg);padding:.25rem .55rem;font-size:.8125rem}
</style>
`,Fn=`<script setup lang="ts">
import { SgoInput } from '../../src'

<\/script>

<template>
  <SgoInput aria-label="描边输入框" placeholder="描边" />
  <SgoInput aria-label="填充输入框" variant="filled" placeholder="填充" />
  <SgoInput aria-label="无边框输入框" variant="borderless" placeholder="无边框" />
  <SgoInput aria-label="下划线输入框" variant="underlined" placeholder="下划线" />
</template>
`,In=`<script setup lang="ts">
import { SgoInput } from '../../src'

<\/script>

<template>
  <SgoInput aria-label="自动增高的项目简介" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="试着输入五行文字" />
</template>
`,Ln=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from '../../src'
const name = ref('')
<\/script>

<template>
  <SgoInput v-model="name" aria-label="项目名称" placeholder="项目名称" />
  <output>{{ name }}</output>
</template>
`,Rn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from '../../src'
const name = ref('')
const touched = ref(false)
<\/script>

<template>
  <SgoInput v-model="name" aria-label="名称" placeholder="至少三个字符"
    @blur="touched = true" @input="touched = true"
    :error="touched && name.length < 3 ? '至少输入三个字符' : ''"
    :status="name.length >= 3 ? 'success' : 'default'" />
</template>
`,zn=`<script setup lang="ts">
import { SgoInput } from '../../src'

<\/script>

<template>
  <SgoInput aria-label="悬停或聚焦时可清空" allow-clear model-value="悬停或聚焦" />
  <SgoInput aria-label="聚焦时可清空" allow-clear clear-trigger="focus" model-value="仅聚焦" />
  <SgoInput aria-label="始终显示清空按钮" allow-clear clear-trigger="always" model-value="始终显示" />
</template>
`,Bn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from '../../src'
const title = ref('示例')
const positions = ['inside', 'outside'] as const
<\/script>

<template>
  <div class="count-example">
    <div v-for="position in positions" :key="position">
      <label :for="'count-' + position">{{ position === 'inside' ? '框内计数' : '框外计数' }}</label>
      <SgoInput v-model="title" :id="'count-' + position" width="100%"
        show-count :maxlength="20" :word-limit-position="position" />
    </div>
  </div>
</template>

<style scoped>
.count-example {
  display: grid;
  width: min(100%, 33rem);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  align-items: start;
  gap: 1rem;
}
.count-example label { display: block; margin-bottom: .5rem; font-size: .875rem }
</style>
`,Vn=`<script setup lang="ts">
import { SgoInput } from '../../src'

<\/script>

<template>
  <SgoInput aria-label="自定义字数统计" model-value="可继续编辑" show-word-limit allow-exceed :maxlength="4" :count-characters="value => Array.from(value).length">
    <template #count="{count,exceeded}">{{ exceeded ? '超出 ' + (count - 4) : count }}</template>
  </SgoInput>
  <SgoInput aria-label="自定义密码操作" type="password" model-value="secret" clearable show-password>
    <template #clear-icon>×</template>
    <template #password-icon="{visible}">{{ visible ? '隐' : '显' }}</template>
  </SgoInput>
</template>
`,Hn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from '../../src'
const code = ref('0012')
<\/script>
<template>
  <SgoInput prefix="No." type="number" v-model="code" :maxlength="6" aria-label="编号" clearable />
  <output>编号 {{ code }}</output>
</template>
`,Un=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput, SgoButton } from '../../src'

const valid = ref(false)
const error = ref('')
function invalid(event: Event) {
  const field = event.target as HTMLInputElement
  error.value = field.validity.valueMissing ? '请输入联系邮箱' : '请输入有效的邮箱地址'
  field.focus()
}
<\/script>

<template>
  <form @submit.prevent="valid = true" @input="valid = false">
    <label for="contact">联系邮箱</label>
    <SgoInput id="contact" name="email" type="email" required
      :error="error" @invalid.prevent="invalid" @input="error = ''"
      autocomplete="email" placeholder="name@example.com" />
    <SgoButton html-type="submit">验证</SgoButton>
    <output aria-live="polite">{{ valid ? '邮箱格式正确' : '' }}</output>
  </form>
</template>

<style scoped>
label{font-size:.875rem;font-weight:500}
form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.625rem;width:min(100%,26rem);align-items:start}
form label,output{grid-column:1/-1;margin:0}
form :deep(.sgo-input-layout){width:100%}
output:empty{display:none}
</style>
`,Wn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput, SgoButton } from '../../src'
const field = ref<InstanceType<typeof SgoInput>>()
<\/script>

<template>
  <SgoInput aria-label="操作目标" ref="field" clearable model-value="选中这段文字" />
  <SgoButton @click="field?.focus()">聚焦</SgoButton>
  <SgoButton @click="field?.select()">全选</SgoButton>
  <SgoButton @click="field?.clear()">清空</SgoButton>
</template>
`,Gn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from '../../src'
const code = ref('00123456')
const digits = (value: string) => value.replace(/\\D/g, '')
const format = (value: string) => value.replace(/(\\d{4})(?=\\d)/g, '$1 ')
<\/script>

<template>
  <SgoInput aria-label="分组编号" v-model="code" inputmode="numeric" :parser="digits" :formatter="format" />
  <output>模型值 {{ code }}</output>
</template>
`,Kn=`<script setup lang="ts">
import { SgoInput } from '../../src'

<\/script>

<template>
  <SgoInput aria-label="项目简介" type="textarea" :rows="3" placeholder="项目简介" />
</template>
`,qn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput, SgoButton } from '../../src'

const valid = ref(false)
const error = ref('')
function invalid(event: Event) {
  const field = event.target as HTMLInputElement
  error.value = field.validity.valueMissing ? '请输入验证码' : '请输入六位数字'
  field.focus()
}
<\/script>

<template>
  <form @submit.prevent="valid = true" @input="valid = false">
    <label for="otp">验证码</label>
    <SgoInput id="otp" name="code" inputmode="numeric"
      autocomplete="one-time-code" pattern="[0-9]{6}"
      required :error="error" @invalid.prevent="invalid" @input="error = ''" :maxlength="6" placeholder="六位数字" />
    <SgoButton html-type="submit">验证</SgoButton>
    <output aria-live="polite">{{ valid ? '验证码格式正确' : '' }}</output>
  </form>
</template>

<style scoped>
label{font-size:.875rem;font-weight:500}
form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.625rem;width:min(100%,26rem);align-items:start}
form label,output{grid-column:1/-1;margin:0}
form :deep(.sgo-input-layout){width:100%}
output:empty{display:none}
</style>
`,Jn=`<script setup lang="ts">
import { SgoInput } from '../../src'

<\/script>

<template>
  <SgoInput type="password" aria-label="密码" autocomplete="new-password" model-value="sample" show-password clearable />
</template>
`,Yn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoInput, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref('')
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoInput :size="size" v-model="value" placeholder="输入项目名称" aria-label="项目名称" />
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,Xn=`<script setup lang="ts">
import { SgoInput } from '../../src'

<\/script>

<template>
  <SgoInput aria-label="网站"><template #prepend>https://</template><template #append>.com</template></SgoInput>
  <SgoInput aria-label="金额"><template #prefix>¥</template><template #suffix>元</template></SgoInput>
</template>
`,Zn=`<script setup lang="ts">
import { SgoInput } from '../../src'

<\/script>

<template>
  <SgoInput aria-label="只读内容" readonly model-value="只读内容" />
  <SgoInput aria-label="禁用内容" disabled model-value="已禁用" />
</template>
`,Qn=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInput } from '../../src'

const original = ref('  Sgo UI  ')
const title = ref(original.value.trim())
const mark = (value: string) => value.replaceAll(' ', '·') || '空'
<\/script>

<template>
  <div class="trim-example">
    <label for="trim-title">项目名称</label>
    <SgoInput id="trim-title" v-model.trim="title" clearable
      width="100%" @input="original = $event" />
    <dl>
      <dt>最近输入</dt><dd>{{ mark(original) }}</dd>
      <dt>模型值</dt><dd>{{ mark(title) }}</dd>
    </dl>
  </div>
</template>

<style scoped>
label{font-size:.875rem;font-weight:500}
.trim-example{display:grid;gap:.65rem;width:min(100%,26rem)}
dl{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:.5rem 1.25rem;margin:0;padding:.875rem 1rem;background:var(--sgo-color-bg-container);border-radius:var(--sgo-border-radius);font-size:.875rem;line-height:1.5}
dt{color:var(--sgo-color-text-secondary)}
dd{margin:0;overflow-wrap:anywhere;font-family:ui-monospace,monospace}
</style>
`,$n=`<script setup lang="ts">
import { SgoLink } from '../../src'
<\/script>
<template>
  <SgoLink href="#/button">查看按钮文档</SgoLink>
</template>
`,er=`<script setup lang="ts">
import { SgoLink } from '../../src'
<\/script>
<template>
  <SgoLink type="secondary" href="#/text">正文排版</SgoLink>
  <SgoLink type="success" href="#/progress">完成进度</SgoLink>
  <SgoLink color="var(--sgo-color-text-secondary)" href="#/css-api">样式参考</SgoLink>
</template>
`,tr=`<script setup lang="ts">
import { SgoLink } from '../../src'
<\/script>
<template>
  <SgoLink href="#/provider">全局配置</SgoLink>
  <SgoLink href="#/provider" disabled>暂不可用</SgoLink>
</template>
`,nr=`<script setup lang="ts">
import { SgoLink } from '../../src'
import { BookOpen, ExternalLink } from '@lucide/vue'
<\/script>
<template>
  <SgoLink href="#/icon"
    ><template #prefix><BookOpen size="1em" aria-hidden="true" /></template>图标文档</SgoLink
  >
  <SgoLink href="https://vuejs.org/" target="_blank"
    >Vue 官网（新窗口）<template #suffix><ExternalLink size="1em" aria-hidden="true" /></template
  ></SgoLink>
</template>
`,rr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoLink, SgoRadioGroup, SgoRadio, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoLink :size="size" href="#/provider">全局配置</SgoLink>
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
`,ir=`<script setup lang="ts">
import { SgoLink } from '../../src'
<\/script>
<template>
  <SgoLink href="#/input" underline>常显下划线</SgoLink>
  <SgoLink href="#/select" underline="hover">悬浮显示</SgoLink>
  <SgoLink href="#/form" :underline="false">无下划线</SgoLink>
</template>
`,ar=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoSwitch, vLoading } from '../../src'
const busy = ref(false)
const saved = ref(false)
<\/script>

<template>
  <SgoSwitch v-model="busy">锁定编辑区</SgoSwitch>
  <div class="editor" v-loading="{ loading: busy, blocking: true, text: '正在保存' }">
    <SgoButton @click="saved = !saved">{{ saved ? '撤销修改' : '保存修改' }}</SgoButton>
  </div>
</template>

<style scoped>
.editor{width:100%;min-height:7rem;display:grid;place-items:center;background:var(--sgo-color-bg-container)}
</style>
`,or=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCard, SgoStatistic, SgoTable, SgoSwitch, SgoConfigProvider } from '../../src'
const busy = ref(false)
const columns = [{ prop: 'name', label: '分组' }, { prop: 'count', label: '记录数' }]
const rows = [{ id: 1, name: '设计组', count: 128 }, { id: 2, name: '开发组', count: 72 }]
<\/script>

<template>
  <SgoSwitch v-model="busy">刷新经营数据</SgoSwitch>
  <SgoConfigProvider class="report" :loading="{ indicator: 'dots' }">
    <SgoStatistic title="本月记录" :value="200" :loading="busy" />
    <SgoTable caption="分组记录" :columns="columns" :data="rows" :loading="busy" />
    <SgoCard :loading="busy">
      设计组占比 64%
      <template #loading><span role="status">正在重新计算分组占比…</span></template>
    </SgoCard>
  </SgoConfigProvider>
</template>

<style scoped>
.report{display:grid;width:100%;grid-template-columns:minmax(0,1fr);gap:var(--sgo-spacing-xl)}
</style>
`,sr=`<script setup lang="ts">
import { SgoLoading } from '../../src'
<\/script>

<template>
  <div class="directions">
    <SgoLoading indicator="orbit" text="正在同步记录" />
    <SgoLoading indicator="orbit" direction="vertical" text="正在同步记录" />
  </div>
</template>

<style scoped>
.directions{display:grid;width:100%;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));place-items:center;gap:var(--sgo-spacing-2xl)}
</style>
`,cr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, SgoSelect, SgoTreeSelect, SgoCascader, SgoConfigProvider } from '../../src'
const busy = ref(true)
const options = [{ label: '杭州', value: 'hz' }, { label: '上海', value: 'sh' }]
<\/script>

<template>
  <SgoSwitch v-model="busy">正在更新选项</SgoSwitch>
  <SgoConfigProvider class="fields" :loading="{ indicator: 'orbit' }">
    <div>城市 · Select<SgoSelect :options="options" :loading="busy" aria-label="城市" /></div>
    <div>区域 · TreeSelect<SgoTreeSelect :options="options" :loading="busy" aria-label="区域" /></div>
    <div>开始地 · Cascader<SgoCascader :options="options" :loading="busy" aria-label="开始地" /></div>
  </SgoConfigProvider>
</template>

<style scoped>
.fields{display:grid;width:100%;gap:var(--sgo-spacing-xl);grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr))}
.fields>div{display:grid;gap:var(--sgo-spacing-md);min-width:0}
</style>
`,lr=`<script setup lang="ts">
import { onUnmounted, ref, shallowRef } from 'vue'
import { SgoButton, SgoLoading, type LoadingHandle } from '../../src'
const target = ref<HTMLElement>()
const handle = shallowRef<LoadingHandle>()
function start() {
  if (target.value && !handle.value) {
    handle.value = SgoLoading.service({ target: target.value, text: '正在上传', indicator: 'bars' })
  }
}
function finish() {
  handle.value?.close()
  handle.value = undefined
}
onUnmounted(finish)
<\/script>

<template>
  <SgoButton :disabled="!!handle" @click="start">开始上传</SgoButton>
  <SgoButton :disabled="!handle" @click="handle?.update({ indicator: 'orbit', text: '正在校验' })">切换到校验</SgoButton>
  <SgoButton :disabled="!handle" @click="finish">关闭遮罩</SgoButton>
  <div ref="target" class="file">记录明细.csv</div>
</template>

<style scoped>
.file{display:grid;place-items:center;width:100%;min-height:7rem;background:var(--sgo-color-fill-tertiary);border-radius:var(--sgo-border-radius)}
</style>
`,ur=`<script setup lang="ts">
import { SgoLoading } from '../../src'
<\/script>
<template>
  <div class="indicators">
    <SgoLoading indicator="spin" text="正在刷新"/>
    <SgoLoading indicator="dots" text="等待回复"/>
    <SgoLoading indicator="bars" text="处理音频"/>
    <SgoLoading indicator="ripple" text="连接设备"/>
    <SgoLoading indicator="orbit" text="同步数据"/>
  </div>
</template>
<style scoped>
.indicators{display:grid;width:100%;gap:1.5rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))}
</style>
`,dr=`<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { SgoProgress, SgoSkeleton, SgoButton, SgoLoading } from '../../src'

const stage = ref<'idle' | 'route' | 'first' | 'refresh'>('idle')
const orders = ref(128)
let timer: ReturnType<typeof setTimeout>
function enter() {
  stage.value = 'route'
  timer = setTimeout(() => {
    stage.value = 'first'
    timer = setTimeout(() => { stage.value = 'idle' }, 1400)
  }, 1200)
}
function refresh() {
  stage.value = 'refresh'
  timer = setTimeout(() => { orders.value += 3; stage.value = 'idle' }, 1200)
}
onUnmounted(() => clearTimeout(timer))
<\/script>

<template>
  <SgoButton :disabled="stage !== 'idle'" @click="enter">模拟进入页面</SgoButton>
  <SgoButton :disabled="stage !== 'idle'" @click="refresh">刷新记录</SgoButton>
  <div class="report">
    <SgoProgress v-if="stage === 'route'" indeterminate width="100%" :stroke-width="2"
      class="top" aria-label="正在打开记录页" />
    <SgoSkeleton :loading="stage === 'first'" :rows="1" active>
      <strong>今日记录</strong>
      <div>{{ orders }} 场</div>
      <SgoLoading :loading="stage === 'refresh'" size="small" text="正在更新" />
    </SgoSkeleton>
  </div>
</template>

<style scoped>
.report{position:relative;box-sizing:border-box;width:100%;padding:var(--sgo-spacing-xl);min-height:8rem;line-height:1.8;background:var(--sgo-color-bg-container)}
.report .top{position:absolute;inset:0 0 auto}
</style>
`,fr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, SgoInfiniteScroll, SgoVirtualScroll } from '../../src'

const busy = ref(true)
const orders = [
  { id: 'A001', amount: '128 人观看' },
  { id: 'A002', amount: '256 人观看' },
  { id: 'A003', amount: '96 人观看' },
]
<\/script>

<template>
  <SgoSwitch v-model="busy">等待列表数据</SgoSwitch>
  <div class="lists">
    <div class="group">
      <header>首次读取 <small>VirtualScroll</small></header>
      <SgoVirtualScroll class="frame" aria-label="首次读取记录" :items="busy ? [] : orders"
        :height="144" :item-height="48" :loading="busy && { indicator: 'ripple' }">
        <template #default="{ index }">
          <div class="row">记录 {{ orders[index].id }}<span>{{ orders[index].amount }}</span></div>
        </template>
      </SgoVirtualScroll>
    </div>
    <div class="group">
      <header>追加记录 <small>InfiniteScroll</small></header>
      <SgoInfiniteScroll class="frame" aria-label="追加记录" :height="144"
        :loading="busy && { indicator: 'dots' }" :finished="!busy">
        <div v-for="order in orders" :key="order.id" class="row">
          记录 {{ order.id }}<span>{{ order.amount }}</span>
        </div>
        <template #finished><div class="done">已全部加载</div></template>
      </SgoInfiniteScroll>
    </div>
  </div>
</template>

<style scoped>
.lists{display:grid;width:100%;gap:var(--sgo-spacing-xl);grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));font-size:var(--sgo-font-size-md)}
.group{min-width:0}
header,.row{display:flex;align-items:center;justify-content:space-between;gap:var(--sgo-spacing-md)}
header{margin-bottom:var(--sgo-spacing-md);font-weight:500}
small,.done{font-size:var(--sgo-caption-font-size);font-weight:400;color:var(--sgo-color-text-secondary)}
.frame{background:var(--sgo-color-bg-container);box-shadow:0 0 0 1px var(--sgo-color-border-secondary);border-radius:var(--sgo-border-radius-lg)}
.row{height:36px;padding-inline:var(--sgo-spacing-lg);font-variant-numeric:tabular-nums;box-shadow:inset 0 -1px var(--sgo-color-border-secondary)}
[role=list] .row{height:48px}
.done{text-align:center;line-height:36px}
</style>
`,pr=`<script setup lang="ts">
import { SgoLoading } from '../../src'
<\/script>

<template>
  <SgoLoading />
  <SgoLoading text="正在同步记录" />
  <SgoLoading :show-text="false" text="正在读取数据" />
</template>
`,mr=`<script setup lang="ts">
import { ref } from 'vue'
import { LoaderCircle } from '@lucide/vue'
import { SgoButton, SgoIcon, SgoLoading, vLoading } from '../../src'

const busy = ref(false)
const options = {
  text: '正在导出报表',
  background: 'color-mix(in srgb, var(--sgo-color-primary) 8%, transparent)',
  customClass: 'report-loading',
}
<\/script>

<template>
  <div class="custom-loading-example">
    <SgoButton color="primary" variant="solid" @click="busy = !busy">
      {{ busy ? '结束加载' : '预览自定义遮罩' }}
    </SgoButton>

    <section v-loading="{ loading: busy, ...options }" class="report-panel">
      <strong>2026 年第一季度经营报表</strong>
      <span>收入　¥ 248,600</span>
      <span>项目　1,284 场</span>
    </section>

    <div class="inline-example">
      <SgoLoading text="正在连接服务">
        <template #loadingIcon>
          <SgoIcon spin><LoaderCircle /></SgoIcon>
        </template>
      </SgoLoading>
      <span>自定义行内图标，通过主题色继承颜色。</span>
    </div>
  </div>
</template>

<style scoped>
.custom-loading-example{display:grid;justify-items:start;gap:1rem;width:100%}
.report-panel{position:relative;display:grid;gap:.35rem;box-sizing:border-box;width:min(100%,34rem);min-height:8rem;align-content:center;padding:1.25rem 1.5rem;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);color:var(--sgo-color-text)}
.report-panel strong{font-size:1rem}
.report-panel span{color:var(--sgo-color-text-secondary);font-size:.875rem}
:deep(.report-loading){border:1px solid var(--sgo-color-primary);backdrop-filter:blur(2px)}
.inline-example{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem;color:var(--sgo-color-text-secondary);font-size:.875rem}
</style>
`,hr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoLoading } from '../../src'

const pending = ref(false)
const result = ref('')
async function run(duration: number) {
  pending.value = true
  result.value = ''
  await new Promise(resolve => setTimeout(resolve, duration))
  result.value = '请求完成 · ' + duration + ' ms'
  pending.value = false
}
<\/script>

<template>
  <SgoButton :disabled="pending" @click="run(100)">快速请求</SgoButton>
  <SgoButton :disabled="pending" @click="run(1500)">慢请求</SgoButton>
  <div class="result">
    <SgoLoading :loading="pending" text="正在读取" :delay="200" />
    <output>{{ result }}</output>
  </div>
</template>

<style scoped>
.result{display:flex;align-items:center;min-height:1.5rem;font-size:.875rem}
</style>
`,gr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, vLoading } from '../../src'
const busy = ref(false)
<\/script>

<template>
  <SgoSwitch v-model="busy">显示加载遮罩</SgoSwitch>
  <div v-loading="{ loading: busy, direction: 'vertical' }" class="panel">本周访问量<br /><strong>26,480</strong></div>
</template>

<style scoped>
.panel{box-sizing:border-box;padding:.875rem 1rem;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);font-size:.875rem;line-height:1.65}
.panel{width:100%;padding:1.5rem}
strong{font-size:1.5rem}
</style>
`,_r=`<script setup lang="ts">
import { SgoButton, useLoading } from '../../src'

const loading = useLoading()
async function loadPage() {
  const mask = loading.open({ target: document.body, direction: 'vertical', text: '正在读取页面数据', delay: 150 })
  try {
    await new Promise((resolve) => setTimeout(resolve, 1300))
  } finally {
    mask.close()
  }
}
<\/script>

<template>
  <SgoButton @click="loadPage">全屏加载</SgoButton>
</template>
`,vr=`<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { RefreshCw } from '@lucide/vue'
import { SgoButton, SgoLoading } from '../../src'

const orders = ref(128)
const pending = ref(false)
let timer: ReturnType<typeof setTimeout>

function refresh() {
  if (pending.value) return
  pending.value = true
  timer = setTimeout(() => {
    orders.value += 3
    pending.value = false
  }, 1500)
}
onUnmounted(() => clearTimeout(timer))
<\/script>

<template>
  <div class="summary">
    <div class="heading">
      <strong>今日记录</strong>
      <SgoButton size="small" :disabled="pending" @click="refresh">
        <template #icon><RefreshCw :size="14" /></template>
        刷新
      </SgoButton>
    </div>
    <div class="stats" aria-live="polite" :aria-busy="pending">
      <div>记录总数<b>{{ orders }}</b></div>
      <div>已审核<b>96</b></div>
      <div>待审核<b>{{ orders - 96 }}</b></div>
    </div>
    <div class="status">
      <SgoLoading v-if="pending" size="small" indicator="orbit" text="正在同步记录" />
      <span v-else>{{ orders === 128 ? '数据已同步' : '已同步 · 新增 3 场' }}</span>
    </div>
  </div>
</template>

<style scoped>
.summary{width:min(100%,32rem);box-sizing:border-box;padding:var(--sgo-spacing-xl);border-radius:var(--sgo-border-radius-lg);background:var(--sgo-color-bg-container);box-shadow:0 0 0 1px var(--sgo-color-border-secondary);font-size:var(--sgo-font-size-md)}
.heading,.status{display:flex;align-items:center}
.heading{justify-content:space-between}
.stats{display:grid;grid-template-columns:repeat(3,1fr);margin-block:var(--sgo-spacing-xl)}
.stats,.status,.status :deep(.sgo-loading){color:var(--sgo-color-text-secondary);font-size:var(--sgo-caption-font-size)}
.stats b{display:block;color:var(--sgo-color-text);font-size:1.375rem;font-weight:500;font-variant-numeric:tabular-nums;margin-top:var(--sgo-spacing-xs)}
.status{line-height:20px;min-height:20px;box-sizing:content-box;padding-top:var(--sgo-spacing-lg);border-top:1px solid var(--sgo-color-border-secondary)}
</style>
`,yr=`<script setup lang="ts">
import { ref } from 'vue'
import { useLoading, SgoButton } from '../../src'
const region = ref<HTMLElement>()
const pending = ref(0)
const orders = ref(25)
const stock = ref(90)
const loading = useLoading()
async function request(text: string, ms: number, apply: () => void) {
  if (!region.value) return
  const handle = loading.open({ target: region.value, text, delay: 150 })

  pending.value++
  try {
    await new Promise((resolve) => setTimeout(resolve, ms))
    apply()
  } finally {
    handle.close()

    pending.value--
  }
}
function run() {
  void request('正在刷新机位', 2100, () => stock.value--)
  void request('正在刷新记录', 900, () => orders.value++)
}
<\/script>

<template>
  <SgoButton :disabled="pending > 0" @click="run">并行刷新</SgoButton>
  <output>剩余 {{ pending }} 个请求</output>
  <div ref="region" class="panel">
    <span>项目 {{ orders }} 场 · 可用机位 {{ stock }} 个</span>
  </div>
</template>

<style scoped>
.panel {
  box-sizing: border-box;
  padding: 0.875rem 1rem;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  font-size: 0.875rem;
  line-height: 1.65;
}
.panel {
  width: 100%;
  padding: 2rem 1rem;
  text-align: center;
}
</style>
`,br=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoLoading, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoLoading :size="size"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,xr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoConfigProvider, SgoSwitch, SgoLoading } from '../../src'
const busy = ref(true)
<\/script>

<template>
  <SgoSwitch v-model="busy">显示加载状态</SgoSwitch>
  <SgoConfigProvider class="priority" :loading="{ indicator: 'orbit', delay: 200 }">
    <SgoButton :loading="busy">继承四点旋转</SgoButton>
    <SgoButton :loading="busy && { indicator: 'dots', delay: 0 }">立即跳点</SgoButton>
    <SgoConfigProvider :loading="{ indicator: 'bars' }">
      <SgoLoading :loading="busy">继承 200 毫秒延迟</SgoLoading>
    </SgoConfigProvider>
    <SgoButton :loading="busy && { indicator: 'dots' }">
      <template #loadingIcon><span aria-hidden="true">⌛</span></template>
      插槽优先
    </SgoButton>
  </SgoConfigProvider>
</template>

<style scoped>
.priority{display:flex;align-items:center;gap:var(--sgo-spacing-xl);flex-wrap:wrap;width:100%}
</style>
`,Sr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoConfigProvider, type LoadingIndicator, SgoSegmented, SgoButton, SgoLoading, SgoSwitch } from '../../src'
const effect = ref<LoadingIndicator>('orbit')
const options = ['spin', 'dots', 'bars', 'ripple', 'orbit']
<\/script>

<template>
  <SgoSegmented v-model="effect" :options="options" aria-label="加载图形" />
  <SgoConfigProvider class="shared" :loading="{ indicator: effect }">
    <SgoButton loading>提交</SgoButton>
    <SgoSwitch loading aria-label="同步" />
    <SgoLoading text="正在同步" />
  </SgoConfigProvider>
</template>

<style scoped>
.shared{display:flex;align-items:center;flex-wrap:wrap;gap:var(--sgo-spacing-xl);width:100%}
</style>
`,Cr=`<script setup lang="ts">
import { SgoButton } from '../../src'
<\/script>

<template>
  <SgoButton href="?startup=preview#/loading" target="_blank">预览启动动画（8 秒）</SgoButton>
</template>
`,wr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoMarquee } from '../../src'
const trips = ref(0)
const done = ref(false)
<\/script>

<template>
  <SgoMarquee
    mode="alternate"
    :loop="2"
    :speed="96"
    width="22rem"
    @cycle="trips = $event"
    @finish="done = true"
    @start="trips = 0; done = false"
  >
    设计评审 · 首页布局、主题切换、表单校验、移动端适配与交付验收
  </SgoMarquee>
  <output>{{ done ? '已完成往返' : '已完成 ' + trips + ' 个单程' }}</output>
</template>
`,Tr=`<script setup lang="ts">
import { SgoMarquee } from '../../src'
<\/script>

<template>
  <SgoMarquee aria-label="服务公告">服务公告 · 周六 02:00 至 03:00 进行例行维护，请提前保存工作。</SgoMarquee>
</template>
`,Er=`<script setup lang="ts">
import { SgoMarquee } from '../../src'
const directions = ['left', 'right'] as const
const names = ['杭州', '深圳', '西安', '成都', '北京', '上海', '广州', '南京']
<\/script>

<template>
  <div class="stack">
    <SgoMarquee v-for="dir in directions" :key="dir" :direction="dir" gap="1rem" :aria-label="dir">
      <div class="tags">
        <span v-for="name in names" :key="name">{{ name }}</span>
      </div>
    </SgoMarquee>
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
.tags {
  display: flex;
  gap: 1rem;
}
.tags span {
  background: var(--sgo-color-primary-bg);
  padding: 0.25rem 0.75rem;
  border-radius: var(--sgo-border-radius);
}
</style>
`,Dr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoMarquee, SgoSwitch } from '../../src'
const long = ref(false)
<\/script>

<template>
  <SgoSwitch v-model="long">使用长消息</SgoSwitch>
  <SgoMarquee only-overflow width="20rem" aria-label="审核通知">
    {{ long ? '审核通过，原始文件将在七个工作日后清理，请及时下载备份。' : '审核通过' }}
  </SgoMarquee>
</template>
`,Or=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoMarquee, SgoSlider, SgoButton } from '../../src'
const speed = ref(50)
const paused = ref(false)
<\/script>

<template>
  <div class="stack">
    <SgoMarquee v-model:paused="paused" :speed="speed" :controls="false" :pause-on-hover="false">
      物流动态 · 货物已从杭州发出，11:00 18:00 送达。
    </SgoMarquee>
    <div class="tools">
      <SgoSlider v-model="speed" :min="10" :max="160" :step="10" width="12rem" aria-label="滚动速度" />
      <output>{{ speed }} px/s</output>
      <SgoButton @click="paused = !paused">{{ paused ? '继续' : '暂停' }}</SgoButton>
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
.tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
}
</style>
`,kr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoMarquee, SgoSegmented } from '../../src'
const direction = ref<'up' | 'down'>('up')
const directions = [
  { value: 'up', label: '向上' },
  { value: 'down', label: '向下' },
]
const events = ['09:10  提交代码', '09:18  完成检查', '09:26  构建成功', '09:30  开始部署', '09:42  验收通过']
<\/script>

<template>
  <SgoSegmented v-model="direction" :options="directions" aria-label="滚动方向" />
  <SgoMarquee class="panel" :direction="direction" :gap="0" height="7.5rem" :speed="24" aria-label="发布动态">
    <div v-for="item in events" :key="item" class="event">{{ item }}</div>
  </SgoMarquee>
</template>

<style scoped>
.panel {
  box-sizing: border-box;
  padding: 0.875rem 1rem;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  font-size: 0.875rem;
  line-height: 1.65;
}
.event {
  height: 2.5rem;
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--sgo-color-border);
  box-sizing: border-box;
}
</style>
`,Ar=`<script setup lang="ts">
import { SgoMasonry } from '../../src'
const notes = [
  ['本周计划', '完成新版图标的尺寸校对，周五前提交评审。'],
  ['会议纪要', '首页采用暖色方案。'],
  ['待确认', '首屏文案、产品照片和移动端裁切比例需要一起确认。'],
  ['项目进度', '第二轮校对已结束。'],
  ['团队日历', '周四 14:00 设计分享，主题是如何组织留白。'],
  ['归档', '春季手册已发布。'],
]
<\/script>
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
`,jr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoMasonry } from '../../src'
const sequential = ref(false)
const columns = ref(0)
const items = ['暮色', '青山', '远山', '晨光', '山谷', '落日']
<\/script>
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
`,Mr=`<script setup lang="ts">
import { ref } from 'vue'
import { Plus, Undo2, X } from '@lucide/vue'
import { SgoMasonry, SgoButton } from '../../src'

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
<\/script>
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
`,Nr=`<script setup lang="ts">
import { SgoMenu } from '../../src'
<\/script>
<template>
  <SgoMenu mode="horizontal" aria-label="项目导航" :items="[{key:'home',label:'概览',href:'#/overview'},{key:'guide',label:'使用指南',href:'#/button'},{key:'admin',label:'管理',disabled:true}]" />
</template>
`,Pr=`<script setup lang="ts">
import {ref} from 'vue'
import {Users,House} from '@lucide/vue'
import {SgoMenu,SgoSwitch} from '../../src'
const collapsed=ref(false)
const selected=ref<(string|number)[]>(['首页'])
const items=[{key:'首页',label:'首页',icon:House},{key:'团队',label:'团队',icon:Users,children:[{key:'设计',label:'设计组'},{key:'开发',label:'开发组'}]}]
<\/script>
<template>
  <div class="example">
    <SgoSwitch v-model="collapsed">折叠导航</SgoSwitch>
    <SgoMenu v-model:selected-keys="selected" aria-label="工作区" mode="inline" :items="items" :inline-indent="20"
      :inline-collapsed="collapsed" trigger-sub-menu-action="click" />
    <output>当前模块 {{selected[0]}}</output>
  </div>
</template>
<style scoped>
.example{display:grid;gap:16px;width:min(100%,240px)}
</style>
`,Fr=`<script setup lang="ts">
import { SgoMenu } from '../../src'
import { ref } from 'vue'
const selected=ref<(string|number)[]>(['成员'])
const open=ref<(string|number)[]>(['team'])
<\/script>
<template>
  <SgoMenu mode="inline" aria-label="团队管理" v-model:selected-keys="selected" v-model:open-keys="open" :items="[{key:'team',label:'团队',children:[{key:'成员',label:'成员'},{key:'权限',label:'权限'}]},{key:'日志',label:'日志'}]" />
  <output>当前模块 {{ selected[0] }}</output>
</template>
`,Ir=`<script setup lang="ts">
import {ref} from 'vue'
import {SgoMenu} from '../../src'
const selected=ref<(string|number)[]>(['项目'])
const items=[{key:'项目',label:'项目'},{key:'设置',label:'设置',children:[
  {key:'成员',label:'成员'},{key:'权限',label:'权限',children:[{key:'角色',label:'角色'},{key:'审计',label:'审计'}]}]}]
<\/script>
<template>
  <SgoMenu v-model:selected-keys="selected" mode="horizontal" aria-label="项目管理" :items="items" :sub-menu-close-delay="0.2" />
  <output>当前模块 {{ selected[0] }}</output>
</template>
`,Lr=`<script setup lang="ts">
import { SgoButton, useMessage } from '../../src'
const message = useMessage()
<\/script>
<template>
  <SgoButton @click="message.success('设置已保存')">保存设置</SgoButton>
</template>
`,Rr=`<script setup lang="ts">
import { SgoButton, useMessage } from '../../src'
const message = useMessage()
<\/script>
<template>
  <SgoButton
    @click="message.warning({ message: '连接中断，请检查网络', duration: 0, closable: true, key: 'offline' })"
    >常驻消息</SgoButton
  >
</template>
`,zr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoMessage, SgoButton } from '../../src'
const count = ref(0)
<\/script>

<template>
  <SgoButton @click="SgoMessage.success('保存成功')">直接调用</SgoButton>
  <SgoButton @click="SgoMessage.service({ message: '更新 ' + ++count + ' 次', key: 'save', closable: true })"
    >服务调用</SgoButton
  >
</template>
`,Br=`<script setup lang="ts">
import { useMessage, SgoButton } from '../../src'
const message = useMessage()
<\/script>

<template>
  <SgoButton @click="message.info('暂无新消息')">信息</SgoButton>
  <SgoButton @click="message.success('上传成功')">成功</SgoButton>
  <SgoButton @click="message.warning('存储空间即将用尽')">警告</SgoButton>
  <SgoButton @click="message.error('上传失败，请重试')">错误</SgoButton>
</template>
`,Vr=`<script setup lang="ts">
import { useMessage, SgoButton } from '../../src'
const message = useMessage()
async function run() {
  const task = message.loading({ key: 'sync', message: '正在同步' })
  await new Promise((resolve) => setTimeout(resolve, 1400))
  task.update({ type: 'success', message: '同步完成' })
}
<\/script>

<template>
  <SgoButton @click="run">模拟同步</SgoButton>
</template>
`,Hr=`<script setup lang="ts">
import { SgoButton, useMessageBox } from '../../src'
const box = useMessageBox()
<\/script>
<template>
  <SgoButton
    @click="box.alert('当前会话已过期，请重新登录。', { title: '登录已过期', confirmText: '知道了' })"
    >查看提醒</SgoButton
  >
</template>
`,Ur=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, useMessageBox } from '../../src'
const box = useMessageBox()
const archived = ref(false)
async function toggle() {
  if (archived.value) archived.value = false
  else
    archived.value = await box.confirm('归档后，项目将移至归档列表。', {
      title: '归档项目？',
      confirmText: '归档',
    })
}
<\/script>
<template>
  <SgoButton @click="toggle">{{ archived ? '恢复项目' : '归档项目' }}</SgoButton>
  <span role="status">{{ archived ? '已归档' : '进行中' }}</span>
</template>
`,Wr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, useMessageBox } from '../../src'
const box = useMessageBox()
const name = ref('设计规范')
async function rename() {
  const next = await box.prompt('项目名称', {
    title: '重命名项目',
    initialValue: name.value,
    validate: async (value) => {
      if (!value.trim()) return '请输入项目名称'
      await new Promise((resolve) => setTimeout(resolve, 300))
      return value.trim() === '已存在' ? '名称已被占用' : undefined
    },
  })
  if (next !== null) name.value = next.trim()
}
<\/script>
<template>
  <SgoButton @click="rename">重命名</SgoButton>
  <span role="status">{{ name }}</span>
</template>
`,Gr=`<script setup lang="ts">
import { h, ref } from 'vue'
import { SgoButton, SgoSelect, useMessageBox } from '../../src'
const box = useMessageBox()
const owners = [
  { value: 0, label: '未分配' },
  { value: 1, label: '林悦' },
  { value: 2, label: '周宁' },
]
const owner = ref(1)
async function assign() {
  const next = await box.prompt<number>('负责人', {
    title: '分配负责人',
    initialValue: owner.value,
    renderField: ({ value, update, pending, label, error, errorId }) =>
      h(SgoSelect, {
        options: owners,
        modelValue: value,
        disabled: pending,
        clearable: false,
        width: '100%',
        'aria-label': label,
        'aria-invalid': !!error,
        'aria-describedby': error ? errorId : undefined,
        'onUpdate:modelValue': (next) => {
          if (typeof next === 'number') update(next)
        },
      }),
  })
  if (next !== null) owner.value = next
}
<\/script>
<template>
  <SgoButton @click="assign">分配负责人</SgoButton>
  <output>{{ owners.find((item) => item.value === owner)?.label }}</output>
</template>
`,Kr=`<script setup lang="ts">
import { useNotification, SgoButton } from '../../src'
const notify = useNotification()
<\/script>

<template>
  <SgoButton
    @click="notify({ title: '导出完成', message: '报表已生成，可在下载记录中查看。', type: 'success' })"
    >导出报表</SgoButton
  >
</template>
`,qr=`<script setup lang="ts">
import { SgoButton, useNotification } from '../../src'
const notify = useNotification()
const positions = {
  'top-left': '左上',
  'top-right': '右上',
  'bottom-left': '左下',
  'bottom-right': '右下',
} as const
<\/script>
<template>
  <SgoButton
    v-for="(label, position) in positions"
    :key="position"
    @click="notify.info({ position, title: '日程提醒', message: '团队周会将在 10 分钟后开始。' })"
    >{{ label }}</SgoButton
  >
</template>
`,Jr=`<script setup lang="ts">
import { useNotification, SgoButton } from '../../src'
const notify = useNotification()
let count = 0
function batch() {
  for (let i = 0; i < 6; i++) {
    notify.success({ title: '任务 ' + ++count, message: '处理完成', duration: 3000 })
  }
}
<\/script>

<template>
  <SgoButton @click="batch()">模拟 6 个任务</SgoButton>
  <SgoButton @click="notify.closeAll()">关闭全部</SgoButton>
</template>
`,Yr=`<script setup lang="ts">
import { useNotification, SgoButton } from '../../src'
const notify = useNotification()
<\/script>

<template>
  <SgoButton @click="notify.info({ title: '收件箱', message: '暂无新消息' })">信息</SgoButton>
  <SgoButton @click="notify.success({ title: '文件已保存', message: '上传成功' })">成功</SgoButton>
  <SgoButton @click="notify.warning({ title: '空间不足', message: '存储空间即将用尽' })">警告</SgoButton>
  <SgoButton @click="notify.error({ title: '无法同步', message: '上传失败，请重试' })">错误</SgoButton>
</template>
`,Xr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInputNumber } from '../../src'
const amount = ref<number | null>(-1.5)
<\/script>

<template>
  <SgoInputNumber v-model="amount" :step="0.5" aria-label="温度" />
  <output>{{ amount ?? '空值' }}</output>
</template>
`,Zr=`<script setup lang="ts">
import { SgoInputNumber } from '../../src'
<\/script>
<template>
  <SgoInputNumber :default-value="3" allow-clear change-on-wheel aria-label="右侧步进" />
  <SgoInputNumber controls-position="both" :default-value="5" aria-label="左右步进" />
  <SgoInputNumber :keyboard="false" :controls="false" :default-value="8" aria-label="仅输入" />
</template>
`,Qr=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInputNumber } from '../../src'
const price = ref<number | null>(128)
<\/script>
<template>
  <SgoInputNumber v-model="price" aria-label="每月预算" prefix="¥" suffix="/月" :min="0" />
  <output>{{ price ?? '未设置' }}</output>
</template>
`,$r=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoInputNumber } from '../../src'
const price = ref<number | null>(12.5)
const currency = new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' })
<\/script>
<template>
  <SgoInputNumber v-model="price" aria-label="项目报价" :precision="2" step="any" />
  <output>{{ price == null ? '未报价' : currency.format(price) }}</output>
</template>
`,ei=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoForm, SgoFormItem, SgoInputNumber } from '../../src'
const data = ref({hours: 2 as number | null})
<\/script>

<template>
  <SgoForm :model="data">
    <SgoFormItem prop="hours" label="持续小时数" required>
      <SgoInputNumber v-model="data.hours" :min="1" :max="24" />
    </SgoFormItem>
  </SgoForm>
</template>
`,ti=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoPagination } from '../../src'
const page = ref(1)
<\/script>

<template>
  <SgoPagination v-model="page" :total="68" />
</template>
`,ni=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoPagination, SgoSwitch } from '../../src'
const few = ref(false)
const locked = ref(false)
const page = ref(8)
<\/script>

<template>
  <SgoSwitch v-model="few">只剩 12 条</SgoSwitch>
  <SgoSwitch v-model="locked">禁用分页</SgoSwitch>
  <SgoPagination v-model="page" :disabled="locked" :total="few ? 12 : 85" show-total />
</template>
`,ri=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoPagination } from '../../src'
const page = ref(3)
const limit = ref(10)
<\/script>

<template>
  <div class="stack">
    <output>第 {{ (page - 1) * limit + 1 }} 至 {{ Math.min(page * limit, 238) }} 条记录</output>
    <SgoPagination
      v-model="page"
      v-model:page-size="limit"
      :total="238"
      show-total
      show-size-changer
      show-quick-jumper
      show-less-items
      :page-size-options="[10, 20, 50]"
    />
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
</style>
`,ii=`<script setup lang="ts">
import { SgoPagination } from '../../src'
<\/script>

<template>
  <SgoPagination :total="210" simple>
    <template #prev>上页</template><template #next>下页</template>
  </SgoPagination>
</template>
`,ai=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoPopconfirm } from '../../src'
const archived=ref(false)
<\/script>
<template>
  <SgoPopconfirm label="归档" title="归档本次会议？" confirm-text="移入归档" :disabled="archived" @confirm="archived=true">可在归档列表恢复。</SgoPopconfirm>
  <output>{{archived?'已归档':'进行中'}}</output>
</template>
`,oi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoPopconfirm } from '../../src'
const pinned=ref(true)
<\/script>
<template>
  <SgoPopconfirm :label="pinned?'取消置顶':'置顶'" :title="pinned?'取消置顶这条消息？':'置顶这条消息？'" @confirm="pinned=!pinned"/>
</template>
`,si=`<script setup lang="ts">
import { SgoPopover } from '../../src'
<\/script>
<template><SgoPopover label="查看负责人" title="林清">设计组 · 产品设计师</SgoPopover></template>
`,ci=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoPopover, SgoButton } from '../../src'
const open=ref(false)
<\/script>
<template>
  <SgoPopover label="同步说明" placement="top" v-model:open="open" v-slot="{close}">
    每小时同步一次。<SgoButton variant="link" @click="close">知道了</SgoButton>
  </SgoPopover>
  <output>{{ open?'已展开':'已收起' }}</output>
</template>
`,li=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoProgress, SgoSlider } from '../../src'
const usage=ref(65)
const color=(n:number)=>n>80?'var(--sgo-color-warning)':'var(--sgo-color-primary)'
<\/script>

<template>
  <SgoProgress type="dashboard" :gap-degree="110" gap-placement="bottom" stroke-linecap="butt" :percentage="usage" :color="color" aria-label="使用率"/>
  <SgoSlider v-model="usage" aria-label="使用率"/>
</template>
`,ui=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSlider, SgoProgress } from '../../src'
const percent=ref(65)
<\/script>

<template>
  <SgoSlider v-model="percent" aria-label="进度"/>
  <SgoProgress :percentage="percent" aria-label="下载"/>
  <SgoProgress type="circle" :status="percent===100?'success':undefined" :percentage="percent" aria-label="同步"/>
</template>
`,di=`<script setup lang="ts">
import { SgoProgress } from '../../src'

<\/script>

<template>
  <SgoProgress :percentage="60" aria-label="上传进度"/>
</template>
`,fi=`<script setup lang="ts">
import { SgoProgress } from '../../src'

<\/script>

<template>
  <div style="display:grid;gap:1rem;max-width:100%">
    <SgoProgress :percentage="100" status="success" aria-label="导入完成">完成</SgoProgress>
    <SgoProgress :percentage="70" status="warning" aria-label="导入暂停">暂停</SgoProgress>
    <SgoProgress :percentage="35" status="danger" aria-label="导入失败">失败</SgoProgress>
  </div>
</template>
`,pi=`<script setup lang="ts">
import { SgoProgress } from '../../src'
const format = (value: number) => \`已上传 \${value} MB / 100 MB\`
<\/script>

<template>
  <SgoProgress :percentage="68" show-tooltip :show-text="false"
    :format="format" aria-label="文件上传" />
  <SgoProgress type="circle" :percentage="42" show-tooltip
    aria-label="同步进度" />
</template>
`,mi=`<script setup lang="ts">
import { SgoProgress } from '../../src'
<\/script>
<template>
  <SgoProgress :percent="60" :steps="10" aria-label="已完成批次" />
  <SgoProgress :percent="68" :steps="10" :rounding="Math.floor" :show-info="false"
    stroke-color="var(--sgo-color-success)" rail-color="var(--sgo-color-border-secondary)" aria-label="已验收批次" />
</template>
`,hi=`<script setup lang="ts">
import { SgoProgress } from '../../src'

<\/script>

<template>
  <div style="display:grid;gap:1rem;width:20rem;max-width:100%">
    <SgoProgress striped :percentage="60" :format="n=>n/10+' / 10'" width="100%" :stroke-width="10" aria-label="导入任务"/>
    <SgoProgress :percentage="0" indeterminate width="100%" aria-label="等待服务器"/>
  </div>
</template>
`,gi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoConfigProvider, SgoInput, SgoSwitch } from '../../src'

const compact = ref(false)
const query = ref('')
<\/script>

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
`,_i=`<script setup lang="ts">
import { ref } from 'vue'
import {
  SgoAutocomplete, SgoCascader, SgoDatePicker, SgoDateTimePicker, SgoInputNumber,
  SgoSegmented, SgoTimePicker, SgoTreeSelect, type SgoValidationStatus,
} from '../../src'
const status = ref<SgoValidationStatus>('warning')
const states = [{label:'正常',value:'default'},{label:'提醒',value:'warning'},{label:'错误',value:'error'}]
const teams = [{label:'设计部',value:'design',children:[{label:'品牌组',value:'brand'}]}]
<\/script>
<template>
  <div class="feedback">
    <SgoSegmented v-model="status" :options="states" aria-label="反馈状态" />
    <output>{{ status==='error' ? '校验不通过，请核对排期和团队。' : status==='warning' ? '排期可能冲突，请确认。' : '排期可用' }}</output>
    <SgoAutocomplete :status="status" :options="['发布会','品牌设计']" placeholder="项目" aria-label="项目" />
    <SgoInputNumber :status="status" :default-value="3" aria-label="人数" />
    <SgoTreeSelect :status="status" :options="teams" placeholder="团队" aria-label="团队" placement="bottomLeft" />
    <SgoCascader :status="status" :options="teams" placeholder="部门路径" aria-label="部门路径" :popup-match-select-width="320" />
    <SgoDatePicker :status="status" placeholder="交付日期" aria-label="交付日期" />
    <SgoTimePicker :status="status" placeholder="开始时间" aria-label="开始时间" />
    <SgoDateTimePicker :status="status" placeholder="截止时间" aria-label="截止时间" />
  </div>
</template>
<style scoped>
.feedback { display:flex; flex-wrap:wrap; align-items:center; gap:12px; width:100% }
.feedback output { width:100% }
</style>
`,vi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoConfigProvider, SgoDatePicker, SgoInput, SgoInputNumber, SgoSelect, SgoSegmented, type SgoFieldVariant } from '../../src'
const variant = ref<SgoFieldVariant>('filled')
const options = [
  { value: 'outlined', label: '描边' }, { value: 'filled', label: '填充' },
  { value: 'underlined', label: '下划线' }, { value: 'borderless', label: '无边框' },
]
<\/script>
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
`,yi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoConfigProvider, SgoDatePicker, SgoEmpty, SgoRadioGroup, SgoRadio, enUS, zhCN } from '../../src'
const english = ref(false)
<\/script>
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
`,bi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoConfigProvider, SgoInput, SgoButton } from '../../src'
const locked = ref(true)
const name = ref('季度计划')
<\/script>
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
`,xi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoButton, SgoConfigProvider, SgoSwitch, SgoProgress } from '../../src'
const index = ref(0)
const active = ref(true)
const automatic = ref(true)
const palettes = [
  { primary: '#4454b9', success: '#14836c' },
  { primary: '#7b4299', success: '#3f729d' },
]
<\/script>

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
`,Si=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoButton, SgoConfigProvider, SgoInput, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const keyword = ref('')
const query = ref('')
function reset() {
  keyword.value = ''
  query.value = ''
}
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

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
`,Ci=`<script setup lang="ts">
import { SgoConfigProvider } from '../../src'
const themes = ['light', 'dark'] as const
const labels = { primary: '处理中', success: '已完成', warning: '待核对', danger: '失败', info: '已归档' }
<\/script>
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
`,wi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoConfigProvider, SgoSwitch, SgoButton, SgoInput } from '../../src'
const themes = ['light', 'dark'] as const
const name = ref('设计系统')
const enabled = ref(true)
function reset() {
  name.value = '设计系统'
  enabled.value = true
}
<\/script>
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
`,Ti=`<script setup lang="ts">
import { SgoQRCode } from '../../src'
<\/script>
<template>
  <SgoQRCode value="https://vuejs.org/" label="扫码访问 Vue 官网" />
  <a href="https://vuejs.org/">Vue 官网</a>
</template>
`,Ei=`<script setup lang="ts">
import { SgoQRCode } from '../../src'

const url = 'https://www.npmjs.com/package/sgo-ui'
const logo = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#d96538"/><path d="M22 9H13a3.5 3.5 0 0 0 0 7h6a3.5 3.5 0 0 1 0 7H10" stroke="white" stroke-width="4" stroke-linecap="round" fill="none"/></svg>'
)
<\/script>

<template>
  <SgoQRCode :value="url" label="打开 SGO UI 的 npm 页面" :size="200"
    :icon="logo" :icon-size="32" text="扫码查看 SGO UI" />
</template>
`,Di=`<script setup lang="ts">
import { SgoQRCode } from '../../src'
const url = 'https://vuejs.org/'
<\/script>

<template>
  <SgoQRCode :value="url" label="访问 Vue 官网">
    <template #text><a :href="url">扫码或直接打开 Vue 官网</a></template>
  </SgoQRCode>
</template>
`,Oi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoQRCode, SgoInput } from '../../src'
const value = ref('上海 · 设计展')
<\/script>
<template>
  <SgoInput v-model="value" clearable aria-label="二维码内容" />
  <SgoQRCode :value="value" label="展览信息" level="Q">
    <template #fallback>{{ value ? '内容过长' : '请输入内容' }}</template>
  </SgoQRCode>
</template>
`,ki=`<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { SgoConfigProvider, SgoQRCode, SgoButton } from '../../src'
const status = ref<'expired'|'active'|'scanned'|'loading'>('expired')
const version = ref(0)
let timer: ReturnType<typeof setTimeout>
function refresh() {
  status.value = 'loading'
  timer = setTimeout(() => {
    version.value++
    status.value = 'active'
  }, 700)
}
onUnmounted(() => clearTimeout(timer))
<\/script>
<template>
  <SgoConfigProvider :loading="{ indicator: 'orbit' }">
    <SgoQRCode :value="'https://vuejs.org/#'+version" label="扫码查看文档" :size="168"
    error-level="H" :status="status" @refresh="refresh" />
  </SgoConfigProvider>
  <SgoButton :disabled="status !== 'active'" @click="status='scanned'">模拟扫码</SgoButton>
  <SgoButton :disabled="status !== 'active' && status !== 'scanned'" @click="status='expired'">模拟过期</SgoButton>
</template>
`,Ai=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadio } from '../../src'
const method = ref('email')
<\/script>

<template>
  <SgoRadio v-model="method" name="channel" value="email">邮件</SgoRadio>
  <SgoRadio v-model="method" name="channel" value="sms">短信</SgoRadio>
</template>
`,ji=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadio } from '../../src'
const answer=ref(false)
const changes=ref(0)
<\/script>

<template>
  <SgoRadio v-model="answer" name="publish" :value="true" @change="changes++">立即发布</SgoRadio>
  <SgoRadio v-model="answer" name="publish" :value="false" @change="changes++">保存草稿</SgoRadio>
  <output>{{answer}} · 已切换 {{changes}} 次</output>
</template>
`,Mi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadio } from '../../src'
const mode=ref('标准')
<\/script>

<template>
  <SgoRadio v-for="v in ['标准','加急']" :key="v" v-model="mode" name="delivery" :value="v" variant="border"/>
</template>
`,Ni=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio } from '../../src'
const range=ref('周')
<\/script>

<template>
  <SgoRadioGroup v-model="range" option-type="button" button-style="solid" block aria-label="统计周期">
    <SgoRadio v-for="item in ['日','周','月']" :key="item" :value="item">{{item}}</SgoRadio>
  </SgoRadioGroup>
</template>
`,Pi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadio, SgoCheckbox } from '../../src'
const value=ref('team')
const locked=ref(true)
<\/script>

<template>
  <SgoRadio v-model="value" name="access" value="team" :disabled="locked">团队</SgoRadio>
  <SgoRadio v-model="value" name="access" value="public">公开</SgoRadio>
  <SgoCheckbox v-model="locked">禁用团队选项</SgoCheckbox>
</template>
`,Fi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup } from '../../src'
const records=[
  {id:0,title:'公开',locked:false},
  {id:1,title:'团队可见',locked:false},
  {id:2,title:'仅管理员',locked:true}
]
const scope=ref(0)
<\/script>

<template>
  <SgoRadioGroup v-model="scope" :options="records" :field-names="{value:'id',label:'title',disabled:'locked'}" aria-label="可见范围"/>
</template>
`,Ii=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio } from '../../src'
const view=ref('all')
<\/script>

<template>
  <SgoRadioGroup v-model="view" aria-label="查看范围">
    <SgoRadio value="all">全部</SgoRadio>
    <SgoRadio value="mine">我的</SgoRadio>
  </SgoRadioGroup>
</template>
`,Li=`<script setup lang="ts">
import {ref} from 'vue'
import {SgoForm,SgoFormItem,SgoRadioGroup,SgoRadio,SgoCheckbox,SgoButton} from '../../src'
const data=ref({channel:null as string|null})
const locked=ref(false)
const saved=ref('')
<\/script>
<template>
  <SgoCheckbox v-model="locked">禁用整组</SgoCheckbox>
  <SgoForm :model="data" @submit="saved=data.channel ?? ''">
    <SgoFormItem label="通知渠道" prop="channel" required>
      <SgoRadioGroup name="channel" v-model="data.channel" :disabled="locked" @change="saved=''">
        <SgoRadio value="邮件">邮件</SgoRadio>
        <SgoRadio value="短信">短信</SgoRadio>
      </SgoRadioGroup>
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" :disabled="locked">保存</SgoButton>
      <output v-if="saved">已保存 {{ saved }}</output>
    </template>
  </SgoForm>
</template>
`,Ri=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref('周')
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoRadioGroup :size="size" :options="['周','月','年']" aria-label="统计周期" variant="button" v-model="value"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,zi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadio, SgoButton } from '../../src'
const delivery=ref('standard')
const result=ref('')
function submit(event:Event){
  result.value=String(new FormData(event.target as HTMLFormElement).get('delivery'))
}
<\/script>

<template>
  <form style="display:flex;align-items:center;flex-wrap:wrap;gap:1rem" @submit.prevent="submit">
    <SgoRadio v-model="delivery" name="delivery" value="standard" required>标准</SgoRadio>
    <SgoRadio v-model="delivery" name="delivery" value="express" required>加急</SgoRadio>
    <SgoButton html-type="submit">提交</SgoButton>
    <output v-if="result">delivery = {{result}}</output>
  </form>
</template>
`,Bi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup } from '../../src'
const plan = ref(0)
const options = [{value:0,label:'基础版'},{value:1,label:'专业版'},{value:2,label:'企业版',disabled:true}]
<\/script>

<template>
  <SgoRadioGroup v-model="plan" aria-label="方案" :options="options" />
  <output>方案 {{plan}}</output>
</template>
`,Vi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup } from '../../src'
const plan=ref(10)
const plans=[{label:'基础版',value:10},{label:'专业版',value:100}]
<\/script>

<template>
  <SgoRadioGroup v-model="plan" variant="border" :options="plans" aria-label="存储套餐">
    <template #option="{option}">
      {{option.label}} <small>{{option.value}} GB</small>
    </template>
  </SgoRadioGroup>
</template>
`,Hi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref('个人')
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoRadio v-for="item in ['个人','团队']" :key="item" v-model="value" :size="size" :value="item">{{item}}</SgoRadio>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,Ui=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio } from '../../src'
const mode=ref(false)
<\/script>

<template>
  <SgoRadioGroup v-model="mode" orientation="vertical" aria-label="发布方式">
    <SgoRadio :value="true">立即发布</SgoRadio>
    <SgoRadio :value="false">保存草稿</SgoRadio>
  </SgoRadioGroup>
</template>
`,Wi=`<script setup lang="ts">
import { SgoRate } from '../../src'
import { Heart } from '@lucide/vue'
const color=(n:number)=>n<3?'var(--sgo-color-warning)':n<5?'var(--sgo-color-primary)':'var(--sgo-color-success)'
<\/script>

<template>
  <SgoRate :icon="Heart" :color="color" show-score clearable aria-label="喜爱程度" :model-value="3"/>
</template>
`,Gi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRate } from '../../src'
const score=ref(3.5)
<\/script>

<template>
  <SgoRate v-model="score" half show-score aria-label="评分"/>
  <SgoRate :model-value="4" readonly aria-label="只读评分"/>
</template>
`,Ki=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRate } from '../../src'
const score=ref(0)
const labels=['未评价','很差','较差','一般','满意','很满意']
<\/script>

<template>
  <SgoRate :tooltips="labels.slice(1)" v-model="score" clearable show-score :format="n=>labels[n]" aria-label="服务评价"/>
</template>
`,qi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRate } from '../../src'
const score=ref(3)
<\/script>

<template>
  <SgoRate v-model="score" show-score aria-label="评分"/>
</template>
`,Ji=`<script setup lang="ts">
import { SgoResult } from '../../src'
<\/script>
<template><SgoResult type="success" title="导入完成">已写入 28 条记录。</SgoResult></template>
`,Yi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoResult, SgoButton } from '../../src'
const done=ref(false)
<\/script>
<template>
  <SgoResult :type="done?'success':'error'" :title="done?'上传完成':'上传中断'">
    {{ done?'附件已保存。':'网络连接中断，文件还未保存。' }}
    <template #actions><SgoButton @click="done=!done">{{ done?'重新演示':'重新上传' }}</SgoButton></template>
  </SgoResult>
</template>
`,Xi=`<script setup lang="ts">
import { computed, ref } from 'vue'
import { SgoResult, SgoSegmented } from '../../src'

const states = [
  { label: '成功', type: 'success', title: '导入完成', detail: '已添加 28 位成员。' },
  { label: '信息', type: 'info', title: '导入已排队', detail: '可在任务中心查看进度。' },
  { label: '警告', type: 'warning', title: '部分导入成功', detail: '已添加 26 位成员，跳过 2 个重复邮箱。' },
  { label: '错误', type: 'error', title: '导入失败', detail: '缺少邮箱列，请按模板修改后重新上传。' }
] as const
const options = states.map(item => item.label)
const selected = ref('警告')
const result = computed(() => states.find(item => item.label === selected.value)!)
<\/script>

<template>
  <SgoSegmented v-model="selected" :options="options" aria-label="导入状态" />
  <SgoResult :type="result.type" :title="result.title" aria-live="polite">
    {{ result.detail }}
  </SgoResult>
</template>
`,Zi=`<script setup lang="ts">
import { SgoRow, SgoCol } from '../../src'
const modes = ['start', 'center', 'end'] as const
<\/script>

<template>
  <div class="examples">
    <div v-for="mode in modes" :key="mode">
      <small>align = {{ mode }}</small>
      <SgoRow :align="mode" :gutter="8">
        <SgoCol v-for="n in [2, 4, 3]" :key="n" :span="8">
          <div class="cell" :style="{ lineHeight: n + 'rem' }">{{ n }}rem</div>
        </SgoCol>
      </SgoRow>
    </div>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
small {
  display: block;
  margin-bottom: 0.4rem;
  color: var(--sgo-color-text-secondary);
}
.sgo-row {
  background: var(--sgo-color-bg-page);
}
.cell {
  padding: 0;
}
</style>
`,Qi=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRow, SgoCol, SgoSwitch } from '../../src'
const spaced = ref(true)
<\/script>

<template>
  <div class="examples">
    <SgoSwitch v-model="spaced">增加垂直间距</SgoSwitch>
    <SgoRow :gutter="spaced ? [16, 12] : 16">
      <SgoCol v-for="n in 6" :key="n" :span="8"
        ><div class="cell">{{ n }}</div></SgoCol
      >
    </SgoRow>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
`,$i=`<script setup lang="ts">
import { SgoRow, SgoCol } from '../../src'
const modes = ['start', 'center', 'end', 'space-between', 'space-around', 'space-evenly'] as const
<\/script>

<template>
  <div class="examples">
    <div v-for="mode in modes" :key="mode">
      <small>justify = {{ mode }}</small>
      <SgoRow :justify="mode">
        <SgoCol v-for="n in 3" :key="n" :span="4"
          ><div class="cell">{{ n }}</div></SgoCol
        >
      </SgoRow>
    </div>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
small {
  display: block;
  margin-bottom: 0.4rem;
  color: var(--sgo-color-text-secondary);
}
.sgo-row {
  background: var(--sgo-color-bg-page);
}
</style>
`,ea=`<script setup lang="ts">
import { SgoRow, SgoCol } from '../../src'
<\/script>

<template>
  <SgoRow :gutter="12">
    <SgoCol :span="8"><div class="cell">8</div></SgoCol>
    <SgoCol :span="16">
      <SgoRow :gutter="8">
        <SgoCol :span="12"><div class="cell">12</div></SgoCol>
        <SgoCol :span="12"><div class="cell">12</div></SgoCol>
      </SgoRow>
    </SgoCol>
  </SgoRow>
</template>

<style scoped>
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
`,ta=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRow, SgoCol, SgoSwitch } from '../../src'
const single = ref(false)
<\/script>

<template>
  <div class="examples">
    <SgoSwitch v-model="single">保持单行</SgoSwitch>
    <div style="overflow: auto">
      <SgoRow :wrap="!single" :gutter="[12, 12]">
        <SgoCol v-for="i in 5" :key="i" :span="8"
          ><div class="cell">栏目 {{ i }}</div></SgoCol
        >
      </SgoRow>
    </div>
  </div>
</template>

<style scoped>
.examples {
  width: 100%;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: minmax(0, 1fr);
}
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
`,na=`<script setup lang="ts">
import { SgoRow, SgoCol } from '../../src'
<\/script>

<template>
  <SgoRow :gutter="16">
    <SgoCol :span="12"><div class="cell">左列</div></SgoCol>
    <SgoCol :span="12"><div class="cell">右列</div></SgoCol>
  </SgoRow>
</template>

<style scoped>
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
`,ra=`<script setup lang="ts">
import { SgoRow, SgoCol } from '../../src'
<\/script>

<template>
  <SgoRow :gutter="{ xs: 8, sm: 16, lg: 32 }">
    <SgoCol v-for="i in 2" :key="i" :span="12"
      ><div class="cell">栏目 {{ i }}</div></SgoCol
    >
  </SgoRow>
</template>

<style scoped>
.cell {
  padding: 0.75rem 0;
  text-align: center;
  background: color-mix(in srgb, var(--sgo-color-primary) 14%, var(--sgo-color-bg-container));
  color: var(--sgo-color-text);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.sgo-col:nth-child(even) > .cell {
  background: color-mix(in srgb, var(--sgo-color-primary) 26%, var(--sgo-color-bg-container));
}
.sgo-row {
  width: 100%;
}
</style>
`,ia=`<script setup lang="ts">
import { SgoScrollbar, SgoSwitch } from '../../src'
import { ref } from 'vue'
const themed = ref(true)
<\/script>
<template>
  <SgoSwitch v-model="themed">使用主题色滑块</SgoSwitch>
  <SgoScrollbar
    height="9rem"
    label="导出队列"
    :thickness="themed ? 8 : undefined"
    :style="themed ? { '--sgo-scroll-thumb': 'var(--sgo-color-primary)', '--sgo-scroll-track': 'var(--sgo-color-primary-bg)' } : {}"
  >
    <div v-for="n in 16" :key="n" class="task">
      <span>月度报表 {{ n }}.pdf</span><span>{{ (n * 0.47).toFixed(1) }} MB</span>
    </div>
  </SgoScrollbar>
</template>
<style scoped>
.task {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.875rem;
  padding: 0.7rem 1rem;
  border-bottom: 1px solid var(--sgo-color-border);
}
.task span + span {
  color: var(--sgo-color-text-secondary);
}
</style>
`,aa=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoScrollbar, SgoSwitch } from '../../src'
const all = ref(false)
<\/script>
<template>
  <SgoSwitch v-model="all">显示全部成员</SgoSwitch>
  <SgoScrollbar max-height="9rem" stable shadow label="团队成员">
    <div
      v-for="i in all ? 24 : 2"
      :key="i"
      style="
        line-height: 2.25rem;
        padding-inline: 1rem;
        border-bottom: 1px solid var(--sgo-color-border);
        font-size: 0.875rem;
      "
    >
      成员 {{ i }}
    </div>
  </SgoScrollbar>
</template>
`,oa=`<script setup lang="ts">
import { SgoScrollbar } from '../../src'
<\/script>
<template>
  <div class="sgo-scroll-blur">
    <SgoScrollbar :height="168" label="变更记录" class="history">
      <div
        v-for="(title, i) in [
          '新增图标集',
          '更新组件文档',
          '优化表单提示',
          '增加英文文案',
          '更新主题色',
          '完善键盘导航',
          '新增导出功能',
          '调整列表间距',
        ]"
        :key="title"
        class="record"
      >
        <span>{{ title }}</span><span>v1.{{ 8 - i }}</span>
      </div>
    </SgoScrollbar>
  </div>
</template>
<style scoped>
.history {
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
}
.record span + span {
  color: var(--sgo-color-text-secondary);
}
.record {
  display: flex;
  justify-content: space-between;
  padding: 0.65rem 1rem;
  border-bottom: 1px solid var(--sgo-color-border);
  font-size: 0.875rem;
}
</style>
`,sa=`<script setup lang="ts">
import { SgoScrollbar } from '../../src'
<\/script>
<template>
  <SgoScrollbar axis="both" :height="204" label="各区域每月记录数量" shadow contain class="ledger">
    <table>
      <thead>
        <tr>
          <th>区域</th>
          <th v-for="m in 12" :key="m">{{ m }} 月</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="i in 12" :key="i">
          <th>区域 {{ i }}</th>
          <td v-for="m in 12" :key="m">{{ 100 + i * 7 + m * 12 }}</td>
        </tr>
      </tbody>
    </table>
  </SgoScrollbar>
</template>
<style scoped>
.ledger {
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
}
table {
  border-spacing: 0;
  width: max-content;
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
}
th,
td {
  min-width: 5rem;
  text-align: right;
  padding: 0.65rem;
  border-bottom: 1px solid var(--sgo-color-border);
}
th {
  position: sticky;
  left: 0;
  background: var(--sgo-color-bg-container);
  text-align: start;
}
thead th {
  top: 0;
  left: auto;
  text-align: right;
  z-index: 1;
}
thead th:first-child {
  left: 0;
  z-index: 2;
  text-align: start;
}
</style>
`,ca=`<script setup lang="ts">
import { SgoScrollbar } from '../../src'
<\/script>
<template>
  <SgoScrollbar axis="x" label="月度销售" style="--sgo-scroll-thumb:var(--sgo-color-primary)">
    <div class="months">
      <span v-for="i in 12" :key="i">{{ i }} 月 · {{ i * 12 + 83 }} 单</span>
    </div>
  </SgoScrollbar>
</template>
<style scoped>
.months {
  display: flex;
  width: max-content;
  gap: 1.5rem;
  padding: 0.875rem;
  font-size: 0.875rem;
}
</style>
`,la=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoScrollbar, type SgoScrollbarInstance } from '../../src'
const list = ref<SgoScrollbarInstance>()
const offset = ref(0)
const state = ref('顶部')
function report({ scrollTop }: { scrollTop: number }) {
  const el = list.value?.viewport
  if (el)
    state.value =
      scrollTop <= 1 ? '顶部' : scrollTop + el.clientHeight >= el.scrollHeight - 1 ? '底部' : '中间'
}
function jump(end: boolean) {
  const el = list.value?.viewport
  if (el) list.value?.scrollTo({ top: end ? el.scrollHeight : 0, behavior: 'smooth' })
}
<\/script>
<template>
  <SgoButton @click="jump(false)">开头</SgoButton>
  <SgoButton @click="list?.scrollBy({ top: 128, behavior: 'smooth' })">下移 128px</SgoButton>
  <SgoButton @click="jump(true)">末尾</SgoButton>
  <output>{{ offset }} px · {{ state }}</output>
  <SgoScrollbar
    ref="list"
    shadow
    height="10rem"
    label="任务列表"
    @scroll="(p) => (offset = Math.round(p.scrollTop))"
    @scroll-end="report"
  >
    <div v-for="i in 50" :key="i" style="line-height: 2rem">任务 {{ i }}</div>
  </SgoScrollbar>
</template>
`,ua=`<script setup lang="ts">
import { ref } from 'vue'
import { AlignCenter, AlignLeft, AlignRight } from '@lucide/vue'
import { SgoSegmented } from '../../src'

const align = ref<'left' | 'center' | 'right'>('center')
const options = [
  { label: '左对齐', value: 'left', icon: AlignLeft },
  { label: '居中', value: 'center', icon: AlignCenter },
  { label: '右对齐', value: 'right', icon: AlignRight },
]
<\/script>

<template>
  <div class="alignment">
    <SgoSegmented v-model="align" shape="round" :options="options" aria-label="文本对齐">
      <template #option="{ option }">
        <component
          :is="options.find((item) => item.value === option.value)?.icon"
          :size="16"
          aria-hidden="true"
        />
        <span class="sgo-sr-only">{{ option.label }}</span>
      </template>
    </SgoSegmented>
    <p :style="{ textAlign: align }">
      <strong>春季新品发布会</strong>
      <small>品牌设计 · 视觉提案</small>
    </p>
  </div>
</template>

<style scoped>
.alignment {
  width: min(100%, 24rem);
  text-align: center;
}
p {
  margin: 12px 0 0;
  padding: 12px;
  background: var(--sgo-color-bg-container);
  border-radius: var(--sgo-border-radius);
  font-size: 14px;
}
small {
  display: block;
  margin-top: 6px;
  color: var(--sgo-color-text-secondary);
  font-size: 12px;
}
</style>
`,da=`<script setup lang="ts">
import { SgoSegmented } from '../../src'
<\/script>

<template>
  <SgoSegmented block default-value="全部" :options="['全部', '待处理', '已完成']" aria-label="任务进度" />
</template>
`,fa=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from '../../src'

const channels = [
  { id: 101, title: '邮件' },
  { id: 205, title: '短信' },
  { id: 308, title: '站内信' },
]
const channelId = ref(101)
<\/script>

<template>
  <div class="value-preview">
    <SgoSegmented
      v-model="channelId"
      :options="channels"
      :field-names="{ label: 'title', value: 'id' }"
      aria-label="通知渠道"
    />
    <output
      >选中 ID <code>{{ channelId }}</code></output
    >
  </div>
</template>

<style scoped>
.value-preview {
  display: grid;
  justify-items: center;
  gap: 0.75rem;
  max-width: 100%;
}
output {
  color: var(--sgo-color-text-secondary);
  font-size: 0.875rem;
}
code {
  color: var(--sgo-color-primary-text);
  font-variant-numeric: tabular-nums;
}
</style>
`,pa=`<script setup lang="ts">
import { computed, ref } from 'vue'
import { SgoSegmented } from '../../src'

const tasks = [
  { title: '确认主视觉', done: true },
  { title: '校对邀请函', done: false },
  { title: '导出海报', done: false },
]
const done = ref(false)
const choices = [
  { label: '待办', value: false },
  { label: '已完成', value: true },
]
const visible = computed(() => tasks.filter((task) => task.done === done.value))
<\/script>

<template>
  <div class="tasks">
    <SgoSegmented v-model="done" :options="choices" aria-label="任务状态">
      <template #option="{ option, selected }">
        {{ option.label }}
        <span class="count" :class="{ active: selected }">{{
          tasks.filter((task) => task.done === option.value).length
        }}</span>
      </template>
    </SgoSegmented>
    <ul aria-live="polite">
      <li v-for="task in visible" :key="task.title">{{ task.title }}</li>
    </ul>
  </div>
</template>

<style scoped>
.tasks {
  width: min(100%, 22rem);
  display: grid;
  justify-items: center;
  gap: 12px;
}
.count {
  padding: 0 0.4em;
  border-radius: 1em;
  background: var(--sgo-color-fill-secondary);
  font-size: 0.85em;
  font-variant-numeric: tabular-nums;
}
.active {
  background: var(--sgo-color-primary-bg);
}
ul {
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  min-height: 76px;
}
li {
  display: flex;
  gap: 10px;
  align-items: center;
  min-height: 38px;
  border-top: 1px solid var(--sgo-color-border-secondary);
  font-size: 14px;
}
li::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--sgo-color-primary);
}
</style>
`,ma=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from '../../src'
const mode = ref('草稿')
const options = [
  { label: '草稿', value: '草稿' },
  { label: '审核中', value: '审核中', disabled: true },
  { label: '已发布', value: '已发布' },
]
<\/script>

<template>
  <div class="examples">
    <div>
      <span>禁用单项</span>
      <SgoSegmented v-model="mode" :options="options" aria-label="禁用单项" />
    </div>
    <div>
      <span>禁用整组</span>
      <SgoSegmented disabled model-value="审核中" :options="options" aria-label="禁用整组" />
    </div>
  </div>
</template>

<style scoped>
.examples {
  display: grid;
  gap: 1rem;
  min-width: 0;
}
.examples > div {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem;
  align-items: center;
}
.examples > div > span {
  color: var(--sgo-color-text-secondary);
  font-size: 0.875rem;
}
@media (max-width: 480px) {
  .examples > div {
    grid-template-columns: 1fr;
    gap: 0.4rem;
    justify-items: start;
  }
}
</style>
`,ha=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoForm, SgoFormItem, SgoSegmented } from '../../src'
const data = ref({ visibility: null as string | null })
const saved = ref('')
<\/script>

<template>
  <SgoForm class="visibility" :model="data" @submit="saved = data.visibility ?? ''" @reset="saved = ''">
    <SgoFormItem label="可见范围" prop="visibility" required>
      <SgoSegmented
        block
        v-model="data.visibility"
        name="visibility"
        :options="['仅自己', '团队', '公开']"
        @change="saved = ''"
      />
    </SgoFormItem>
    <template #actions>
      <SgoButton html-type="submit" color="primary" variant="solid">保存</SgoButton>
      <SgoButton html-type="reset">重置</SgoButton>
      <output v-if="saved">已保存 · {{ saved }}</output>
    </template>
  </SgoForm>
</template>

<style scoped>
.visibility {
  width: min(100%, 22rem);
}
</style>
`,ga=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSegmented, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref('本周')
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoSegmented v-model="value" :options="['今日', '本周', '本月']" :size="size" aria-label="统计周期" />
    </div>
  </div>
</template>

<style scoped>
.size-demo {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  gap: 1rem;
  max-width: 100%;
}
.sample {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  width: 100%;
  min-height: 2.5rem;
}
</style>
`,_a=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from '../../src'
const days = ref(7)
const options = [
  { label: '一周', value: 7 },
  { label: '两周', value: 14 },
  { label: '四周', value: 28 },
]
<\/script>

<template>
  <div class="value-preview">
    <SgoSegmented v-model="days" :options="options" aria-label="统计周期" />
    <output
      >最近 <code>{{ days }}</code> 天</output
    >
  </div>
</template>

<style scoped>
.value-preview {
  display: grid;
  justify-items: center;
  gap: 0.75rem;
  max-width: 100%;
}
output {
  color: var(--sgo-color-text-secondary);
  font-size: 0.875rem;
}
code {
  color: var(--sgo-color-primary-text);
  font-variant-numeric: tabular-nums;
}
</style>
`,va=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSegmented } from '../../src'

const period = ref('本周')
<\/script>

<template>
  <SgoSegmented v-model="period" :options="['今日', '本周', '本月', '全年']" aria-label="统计周期" />
</template>
`,ya=`<script setup lang="ts">
import { SgoSegmented } from '../../src'
const options = ['按日', '按周', '按月']
<\/script>

<template>
  <SgoSegmented
    orientation="vertical"
    default-value="按日"
    :options="options"
    aria-label="报表周期"
  />
</template>
`,ba=`<script setup lang="ts">
import { ref } from 'vue'
import { LayoutGrid, List, FileText, Image, Film } from '@lucide/vue'
import { SgoSegmented } from '../../src'

const view = ref('列表')
const files = [
  { name: '品牌手册', type: 'PDF', icon: FileText },
  { name: '发布会海报', type: 'PNG', icon: Image },
  { name: '产品短片', type: 'MP4', icon: Film },
]
<\/script>

<template>
  <div class="library">
    <header>
      <strong>项目文件</strong>
      <SgoSegmented v-model="view" :options="['列表', '网格']" aria-label="文件视图">
        <template #option="{ option }">
          <component :is="option.value === '列表' ? List : LayoutGrid" :size="16" aria-hidden="true" />
          {{ option.label }}
        </template>
      </SgoSegmented>
    </header>
    <ul :class="{ grid: view === '网格' }">
      <li v-for="file in files" :key="file.name">
        <component :is="file.icon" :size="view === '列表' ? 18 : 28" aria-hidden="true" />
        {{ file.name }}
        <small>{{ file.type }}</small>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.library {
  width: min(100%, 32rem);
  font-size: var(--sgo-font-size-md);
}
header,
li {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
header {
  justify-content: space-between;
}
ul {
  padding: 0;
  margin: 1rem 0 0;
  min-height: 9rem;
  list-style: none;
}
li {
  padding: 12px 0;
  border-top: 1px solid var(--sgo-color-border-secondary);
  min-height: 48px;
}
li svg {
  color: var(--sgo-color-primary-text);
}
small {
  margin-inline-start: auto;
  color: var(--sgo-color-text-secondary);
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.grid li {
  flex-direction: column;
  justify-content: center;
  padding: 12px 4px;
  text-align: center;
  overflow-wrap: anywhere;
  background: var(--sgo-color-fill-tertiary);
  border: 0;
  border-radius: var(--sgo-border-radius);
}
.grid small {
  margin: 0;
}
</style>
`,xa=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from '../../src'
const selected = ref<string | null>(null)
const start = 9 * 60
const end = 18 * 60
const step = 30
const options = Array.from({ length: Math.floor((end - start) / step) + 1 }, (_, i) => {
  const minutes = start + i * step
  const value = [Math.floor(minutes / 60), minutes % 60].map(n => String(n).padStart(2, '0')).join(':')
  return { value, label: value, disabled: value === '10:00' }
})
<\/script>
<template>
  <SgoSelect v-model="selected" :options="options" searchable clearable placeholder="预约时段" aria-label="预约时段" />
  <output>{{ selected ?? '未预约' }}</output>
</template>
`,Sa=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from '../../src'
const city = ref<string | null>(null)
const options = [
  { label: '上海', value: 'sh' },
  { label: '深圳', value: 'sz' },
  { label: '杭州', value: 'hz' }
]
<\/script>
<template>
  <SgoSelect v-model="city" :options="options" aria-label="城市" />
</template>
`,Ca=`<script setup lang="ts">
import { SgoSelect } from '../../src'
const options = ['上海','深圳','杭州','广州'].map(city=>({label:city,value:city}))
<\/script>

<template>
  <SgoSelect :options="options" multiple :default-value="['上海','深圳','杭州']"
    :collapse-tags="1" show-select-all searchable clearable aria-label="服务城市" />
</template>
`,wa=`<script setup lang="ts">
import { SgoSelect } from '../../src'
const options = ['上海','深圳','杭州','广州'].map(city=>({label:city,value:city}))
<\/script>

<template>
  <SgoSelect aria-label="禁用的城市选择" :options="options" model-value="上海" disabled />
  <SgoSelect aria-label="已锁定上海的城市多选" :options="options" multiple :model-value="['上海','深圳']" :disabled-keys="['上海']" clearable />
</template>
`,Ta=`<script setup lang="ts">
import { SgoSelect } from '../../src'
const rows=[{id:0,name:'研发部'},{id:1,name:'设计部'},{id:2,name:'旧部门',archived:true}]
<\/script>

<template>
  <SgoSelect :options="rows" :field-names="{label:'name',value:'id',disabled:'archived'}" clearable aria-label="部门" />
</template>
`,Ea=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from '../../src'
const people = [
  {id:0,name:'林溪',team:'产品组',code:'P01'},
  {id:1,name:'陈晨',team:'研发组',code:'D02'},
  {id:2,name:'江宁',team:'设计组',code:'U03'}
]
const fields = {value:'id',label:'name',keywords:'code'}
const person = ref<number|null>(0)
function personRow(row:unknown):row is typeof people[number] {
  return !!row && typeof row==='object' && 'code' in row && 'team' in row
}
<\/script>

<template>
  <SgoSelect v-model="person" :options="people" :field-names="fields" searchable clearable aria-label="负责人">
    <template #option="{option,raw}">
      <span>{{option.label}}</span>
      <small v-if="personRow(raw)">{{raw.team}}</small>
    </template>
    <template #label="{option,raw}">
      <small v-if="personRow(raw)">{{raw.code}}</small>{{option.label}}
    </template>
  </SgoSelect>
</template>
`,Da=`<script setup lang="ts">
import { SgoSelect } from '../../src'
const options = [
  {value:0,label:'上海',group:'华东',keywords:'shanghai'},
  {value:1,label:'杭州',group:'华东',keywords:'hangzhou'},
  {value:2,label:'苏州',group:'华东',disabled:true},
  {value:3,label:'深圳',group:'华南',keywords:'shenzhen'},
  {value:4,label:'广州',group:'华南',keywords:'guangzhou'}
]
<\/script>

<template>
  <SgoSelect multiple :max-count="2" :max-tag-count="1" :options="options" allow-clear aria-label="目的地" />
</template>
`,Oa=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from '../../src'

const department = ref(0)
const partners = ref([1])
const options = [
  { label: '华东区域数字化产品与客户服务中心', value: 0 },
  { label: '跨部门设计规范与开发协作中心', value: 1 },
  { label: '财务部', value: 2 },
]
<\/script>

<template>
  <SgoSelect v-model="department" aria-label="所属部门" :options="options" :width="190" />
  <SgoSelect v-model="partners" aria-label="协作部门" :options="options" multiple :max-tag-text-length="6" :width="190" />
</template>
`,ka=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from '../../src'
const city = ref<string[]>(['sh','sz','hz'])
const options = [
  { label: '上海', value: 'sh' },
  { label: '深圳', value: 'sz' },
  { label: '杭州', value: 'hz' }
]
<\/script>
<template>
  <SgoSelect v-model="city" :options="options" multiple aria-label="城市" />
</template>
`,Aa=`<script setup lang="ts">
import { Search } from '@lucide/vue'
import { SgoSelect, SgoInput } from '../../src'
const options = ['上海','深圳','杭州','广州'].map(city=>({label:city,value:city}))
<\/script>

<template>
  <SgoSelect :options="options" multiple searchable clearable aria-label="城市">
    <template #search="{query,update}">
      <SgoInput width="100%" clearable aria-label="搜索城市" placeholder="搜索城市"
        :model-value="query" @update:model-value="update">
        <template #prefix><Search/></template>
      </SgoInput>
    </template>
    <template #footer="{selected}"><output>已选 {{ selected.length }} 项</output></template>
  </SgoSelect>
</template>
`,ja=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoSelect } from '../../src'

const open = ref(false)
const value = ref('SHA')
const options = [
  { label: '上海', value: 'SHA' },
  { label: '深圳', value: 'SZX' },
  { label: '成都', value: 'CTU' },
]
<\/script>

<template>
  <SgoButton @pointerdown.stop @mousedown.prevent @click="open = !open">{{ open ? '收起面板' : '展开面板' }}</SgoButton>
  <SgoSelect v-model="value" v-model:open="open" :options="options" :width="144"
    :popup-match-select-width="256" placement="bottomRight" aria-label="出发城市">
    <template #option="{ option }">
      <span>{{ option.label }}</span>
      <span class="code">{{ option.value }}</span>
    </template>
  </SgoSelect>
</template>

<style scoped>
.code { margin-inline-start:auto; color:var(--sgo-color-text-secondary); font-variant-numeric:tabular-nums }
</style>
`,Ma=`<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { SgoSelect, SgoRadioGroup } from '../../src'
const hosts =
  '林晓 陈雨 方岩 周晴 夏禾 陆琪 温宁 安然 沈星 李静 唐雅 苏晚 许安 叶欣 陈晨 孙悦 赵青 陈果 周宁 方可 刘琳 贺云 陆晓 徐阳 林安 叶宁 周苗 张南 江月 易凡'
    .split(' ')
    .map((label, value) => ({ label, value }))
const host = ref<number | null>(12)
const pageSize = 10
const keyword = ref('')
const results = computed(() => hosts.filter((item) => item.label.includes(keyword.value)))
const visible = ref<typeof hosts>([])
const mode = ref('正常')
const modes = ['正常', '首屏失败', '翻页失败']
const loading = ref(false)
const firstError = ref(false)
const pageError = ref(false)
let failure = ''
let timer: ReturnType<typeof setTimeout>

function request(append: boolean) {
  clearTimeout(timer)
  firstError.value = pageError.value = false
  loading.value = true
  timer = setTimeout(() => {
    if (append && failure === '翻页失败') {
      failure = ''
      pageError.value = true
    } else if (!append && failure === '首屏失败') {
      failure = ''
      firstError.value = true
    } else {
      visible.value = results.value.slice(0, (append ? visible.value.length : 0) + pageSize)
    }
    loading.value = false
  }, 750)
}

function search(q: string) {
  keyword.value = q.trim()
  visible.value = []
  request(false)
}

// 进入示例即请求首屏。切换场景时重新演练，保留已选成员。
watch(mode, value => {
  failure = value
  search('')
}, { immediate: true })
onUnmounted(() => clearTimeout(timer))
<\/script>
<template>
  <div class="remote">
    <SgoRadioGroup v-model="mode" block variant="button" :options="modes.map(value => ({value,label:value}))" aria-label="模拟请求结果" />
    <SgoSelect
      v-model="host"
      remote
      clearable
      :loading="loading"
      :options="visible"
      :selected-options="hosts.filter((item) => item.value === host)"
      :has-more="visible.length > 0 && visible.length < results.length"
      :load-error="firstError"
      :load-more-error="pageError"
      @retry="search"
      @load-more="request(true)"
      @search="search"
      aria-label="远程选择成员"
    />
  </div>
</template>
<style scoped>
.remote {
  display: grid;
  width: min(16rem, 100%);
  grid-template-columns: minmax(0, 1fr);
  gap: var(--sgo-spacing-md);
}
</style>
`,Na=`<script setup lang="ts">
import { SgoSelect } from '../../src'
const options = [
  {value:0,label:'上海',group:'华东',keywords:'shanghai'},
  {value:1,label:'杭州',group:'华东',keywords:'hangzhou'},
  {value:2,label:'苏州',group:'华东',disabled:true},
  {value:3,label:'深圳',group:'华南',keywords:'shenzhen'},
  {value:4,label:'广州',group:'华南',keywords:'guangzhou'}
]
<\/script>

<template>
  <SgoSelect :options="options" show-search allow-clear placeholder="搜索城市或拼音" aria-label="搜索城市" />
</template>
`,Pa=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSelect, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref('北京')
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoSelect :size="size" v-model="value" :options="['北京','上海','广州']" aria-label="城市" />
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,Fa=`<script setup lang="ts">
import { SgoSelect } from '../../src'

<\/script>

<template>
  <SgoSelect aria-label="正在加载的选项" :options="[]" loading placeholder="选择城市" />
  <SgoSelect aria-label="暂无选项" :options="[]" placeholder="选择部门" />
</template>
`,Ia=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSelect } from '../../src'
const people = [
  {id:0,name:'林溪',team:'产品组',code:'P01'},
  {id:1,name:'陈晨',team:'研发组',code:'D02'},
  {id:2,name:'江宁',team:'设计组',code:'U03'}
]
const fields = {value:'id',label:'name',keywords:'code'}
const members=ref([0,1,2])
<\/script>

<template>
  <SgoSelect v-model="members" multiple :options="people" :field-names="fields"
    :collapse-tags="1" clearable aria-label="协作成员">
    <template #tag="{option}">@{{option.label}}</template>
    <template #collapse="{options}">另 {{options.length}} 人</template>
  </SgoSelect>
</template>
`,La=`<script setup lang="ts">
import { SgoSelect } from '../../src'
const options = Array.from({length:10000},(_,i)=>({label:'仓位 '+(i+1),value:i+1}))
<\/script>
<template>
  <SgoSelect :options="options" :virtual-item-height="36" searchable aria-label="仓位" />
</template>
`,Ra=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoMessageBox } from '../../src'
const read = ref(false)
async function run() {
  await SgoMessageBox.alert('系统将在今晚 23:00 升级，请提前保存工作。', { title: '维护提醒' })
  read.value = true
}
<\/script>
<template>
  <SgoButton color="primary" variant="solid" @click="run">查看提醒</SgoButton>
  <output>{{ read ? '已读' : '未读' }}</output>
</template>
`,za=`<script setup lang="ts">
import { h, ref } from 'vue'
import { SgoButton, SgoCheckbox, useDialog } from '../../src'
const dialog = useDialog()
const channels = ['站内信', '电子邮件']
const saved = ref(['站内信'])
async function edit() {
  const draft = ref([...saved.value])
  const panel = dialog.open({
    title: '接收通知的方式',
    confirmText: '保存',
    width: '24rem',
    content: () =>
      h(
        'div',
        { style: { display: 'grid', gap: '1rem' } },
        channels.map((channel) =>
          h(
            SgoCheckbox,
            {
              key: channel,
              modelValue: draft.value.includes(channel),
              'onUpdate:modelValue': (checked) => {
                draft.value = checked
                  ? [...draft.value, channel]
                  : draft.value.filter((item) => item !== channel)
              },
            },
            () => channel,
          ),
        ),
      ),
  })
  if ((await panel.closed) === 'confirm') saved.value = draft.value
}
<\/script>
<template>
  <SgoButton color="primary" variant="solid" @click="edit">通知设置</SgoButton>
  <output>{{ saved.join('、') || '不接收通知' }}</output>
</template>
`,Ba=`<script setup lang="ts">
import { ref, h } from 'vue'
import { SgoButton, SgoDialog, SgoCheckbox } from '../../src'
function run() {
  const agreed = ref(false)
  const error = ref(false)
  SgoDialog.service({
    title: '共享文件',
    confirmText: '继续',
    content: () => [
      h(
        SgoCheckbox,
        {
          modelValue: agreed.value,
          'onUpdate:modelValue': (value) => {
            agreed.value = !!value
            error.value = false
          },
        },
        () => '同意团队成员查看此文件',
      ),
      error.value
        ? h('div', { role: 'alert', style: { color: 'var(--sgo-color-danger)' } }, '请先勾选授权选项')
        : null,
    ],
    beforeClose(reason) {
      error.value = reason === 'confirm' && !agreed.value
      return !error.value
    },
  })
}
<\/script>
<template>
  <SgoButton color="primary" variant="solid" @click="run">共享文件</SgoButton>
</template>
`,Va=`<script setup lang="ts">
import { h } from 'vue'
import { SgoButton, useDrawer } from '../../src'
const drawer = useDrawer()
function details() {
  drawer.open({
    title: '导出记录',
    width: '22rem',
    content: () =>
      h(
        'dl',
        { style: { display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1rem', margin: 0 } },
        Object.entries({ 文件: '设计规范.pdf', 大小: '2.4 MB', 格式: 'PDF', 状态: '导出完成' }).flatMap(
          ([key, value]) => [
            h('dt', { style: { color: 'var(--sgo-color-text-secondary)' } }, key),
            h('dd', { style: { margin: 0 } }, value),
          ],
        ),
      ),
  })
}
<\/script>
<template><SgoButton color="primary" variant="solid" @click="details">查看导出记录</SgoButton></template>
`,Ha=`<script setup lang="ts">
import { h } from 'vue'
import { SgoButton, SgoDrawer } from '../../src'
function run() {
  const panel = SgoDrawer.service({
    title: '快捷键',
    placement: 'bottom',
    height: 'fit-content',
    content: () =>
      h('div', { style: { display: 'grid', gap: '1rem', justifyItems: 'start' } }, [
        'Esc 关闭当前面板，Tab 切换焦点。',
        h(SgoButton, { onClick: () => panel.close() }, () => '知道了'),
      ]),
  })
}
<\/script>
<template>
  <SgoButton color="primary" variant="solid" @click="run">查看快捷键</SgoButton>
</template>
`,Ua=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, useLoading } from '../../src'
const loading = useLoading()
const region = ref<HTMLElement>()
const busy = ref(false)
const version = ref(1)
async function refresh() {
  if (busy.value || !region.value) return
  busy.value = true
  const mask = loading.open({ target: region.value, text: '读取目录' })
  try {
    await new Promise((resolve) => setTimeout(resolve, 900))
    mask.update({ text: '更新索引' })
    await new Promise((resolve) => setTimeout(resolve, 900))
    version.value++
  } finally {
    mask.close()
    busy.value = false
  }
}
<\/script>
<template>
  <div class="catalog">
    <SgoButton color="primary" variant="solid" :disabled="busy" @click="refresh">刷新目录</SgoButton>
    <div ref="region" class="region">
      <output>组件目录 · 第 {{ version }} 版</output>
    </div>
  </div>
</template>
<style scoped>
.catalog {
  display: grid;
  justify-items: start;
  width: 100%;
  gap: 1rem;
}
.region {
  box-sizing: border-box;
  display: grid;
  place-items: center;
  width: 100%;
  min-height: 8rem;
  background: var(--sgo-color-bg-page);
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  overflow: hidden;
}
.region[aria-busy='true'] output {
  visibility: hidden;
}
</style>
`,Wa=`<script setup lang="ts">
import { SgoButton, useMessage } from '../../src'
const message = useMessage()
function preview() {
  message.info({ key: 'offline', message: '已离线，修改暂存于本地', duration: 0, closable: true })
}
<\/script>
<template>
  <SgoButton color="primary" variant="solid" @click="preview">模拟离线</SgoButton>
  <SgoButton @click="message.closeAll()">清除本例消息</SgoButton>
</template>
`,Ga=`<script setup lang="ts">
import { SgoButton, SgoNotification } from '../../src'
function run() {
  SgoNotification.success({ title: '导出完成', message: '设计规范.pdf 已保存到文件中心。' })
}
<\/script>
<template>
  <SgoButton color="primary" variant="solid" @click="run">模拟导出完成</SgoButton>
</template>
`,Ka=`<script setup lang="ts">
import { SgoButton, useImagePreview } from '../../src'
const preview = useImagePreview()
<\/script>
<template>
  <SgoButton @click="preview.open(['./landscape-0.jpg'], 0, '日落时的群山')">查看原图</SgoButton>
</template>
`,qa=`<script setup lang="ts">
import { SgoButton, useNotification } from '../../src'
const notify = useNotification()
let count = 0
function receive() {
  notify.info({ key: 'inbox', title: '文件收件箱', message: '已收到 ' + ++count + ' 个文件' })
}
<\/script>
<template><SgoButton color="primary" variant="solid" @click="receive">接收文件</SgoButton></template>
`,Ja=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, useMessageBox, useMessage, useLoading } from '../../src'
const box = useMessageBox()
const message = useMessage()
const region = ref<HTMLElement>()
const count = ref(0)
const busy = ref(false)
const loading = useLoading()
async function sync() {
  if (busy.value || !(await box.confirm('立即同步当前目录？', { title: '同步目录', confirmText: '开始同步' })) || !region.value) return
  busy.value = true
  const mask = loading.open({ target: region.value, text: '同步中' })
  try {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    count.value++
    message.success('同步完成')
  } finally {
    mask.close()
    busy.value = false
  }
}
<\/script>
<template>
  <div class="sync">
    <SgoButton color="primary" variant="solid" :disabled="busy" @click="sync">同步目录</SgoButton>
    <output aria-live="polite">已同步 {{ count }} 次</output>
    <div ref="region" class="result">项目目录 · 12 个文件</div>
  </div>
</template>
<style scoped>
.sync {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  width: 100%;
  gap: .75rem;
}
.result {
  display: grid;
  place-items: center;
  min-height: 6rem;
  box-sizing: border-box;
  width: 100%;
  background: var(--sgo-color-bg-page);
  overflow: hidden;
  padding: 1rem;
  min-width: 8rem;
  text-align: center;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
}
</style>
`,Ya=`<script setup lang="ts">
import { SgoLayout, SgoProgress } from '../../src'
<\/script>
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
`,Xa=`<script setup lang="ts">
import { Folder, Images, Archive } from '@lucide/vue'
import { ref } from 'vue'
import { SgoButton, SgoLayout } from '../../src'
const icons = [Folder, Images, Archive]
const selected = ref(0)
const names = ['项目', '素材', '归档']
<\/script>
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
`,Za=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoLayout } from '../../src'
const collapsed = ref(false)
<\/script>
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
`,Qa=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoLayout, SgoSkeleton, SgoBadge, SgoAvatar, SgoSwitch, SgoCard, SgoButton } from '../../src'
const loading=ref(false)
const count=ref(12)
<\/script>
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
`,$a=`<script setup lang="ts">
import { SgoSkeleton } from '../../src'
<\/script>
<template><SgoSkeleton :rows="2" /></template>
`,eo=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSkeleton, SgoSwitch, SgoAvatar } from '../../src'
const pending=ref(true)
const active=ref(true)
<\/script>
<template>
  <SgoSwitch v-model="pending">加载中</SgoSwitch>
  <SgoSwitch v-model="active" :disabled="!pending">扫光动画</SgoSwitch>
  <SgoSkeleton avatar :active="active" :loading="pending" :title="false" :rows="2">
    <SgoAvatar>周</SgoAvatar> 周岚 · 产品设计
  </SgoSkeleton>
</template>
`,to=`<script setup lang="ts">
import { SgoSlider } from '../../src'

<\/script>

<template>
  <SgoSlider :default-value="50" :marks="{0:'低',50:'中',100:'高'}" show-tooltip aria-label="强度"/>
</template>
`,no=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSlider } from '../../src'
const amount=ref(40)
<\/script>

<template>
  <SgoSlider v-model="amount" width="24rem" :step="10" show-input show-stops aria-label="额度"/>
</template>
`,ro=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSlider } from '../../src'
const price=ref<[number,number]>([20,80])
<\/script>

<template>
  <SgoSlider show-tooltip v-model="price" range :step="5" width="24rem" :format="n=>'¥'+n" show-value aria-label="价格"/>
</template>
`,io=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSlider } from '../../src'
const distance = ref(30)
<\/script>
<template>
  <SgoSlider v-model="distance" reverse dots :step="10" show-tooltip show-value
    :marks="{0:'近',100:'远'}" aria-label="距离" />
</template>
`,ao=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSlider } from '../../src'
const volume=ref(40)
<\/script>

<template>
  <SgoSlider v-model="volume" :step="5" show-value aria-label="音量"/>
</template>
`,oo=`<script setup lang="ts">
import { SgoSlider } from '../../src'

<\/script>

<template>
  <SgoSlider show-tooltip vertical show-value :default-value="60" aria-label="音量"/>
</template>
`,so=`<script setup lang="ts">
import { SgoSpace, SgoButton } from '../../src'
<\/script>
<template>
  <SgoSpace wrap>
    <SgoButton type="primary">新建项目</SgoButton>
    <SgoButton>导入项目</SgoButton>
    <SgoButton type="text">查看归档</SgoButton>
  </SgoSpace>
</template>
`,co=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSpace, SgoSpaceCompact, SgoInput, SgoButton } from '../../src'
const query=ref('')
const projects=['品牌升级','新品发布','品牌手册']
const results=ref(projects)
function search(){ results.value=projects.filter(name=>name.includes(query.value.trim())) }
<\/script>
<template>
  <SgoSpace orientation="vertical" block>
    <SgoSpaceCompact block aria-label="搜索项目">
      <SgoInput v-model="query" aria-label="项目名称" placeholder="输入品牌试试" @keydown.enter="search" />
      <SgoButton type="primary" @click="search">搜索</SgoButton>
    </SgoSpaceCompact>
    <output>{{ results.join('、') || '没有匹配项目' }}</output>
  </SgoSpace>
</template>
`,lo=`<script setup lang="ts">
import { SgoSpaceCompact, SgoButton } from '../../src'

<\/script>

<template>
  <SgoSpaceCompact color="geekblue" variant="solid" style="--sgo-button-border-radius:10px" aria-label="文档操作">
    <SgoButton>编辑</SgoButton>
    <SgoButton>复制</SgoButton>
    <SgoButton variant="solid" color="danger">删除</SgoButton>
  </SgoSpaceCompact>
</template>
`,uo=`<script setup lang="ts">
import { SgoSpace } from '../../src'
<\/script>
<template>
  <SgoSpace separator="·">
    <span v-for="item in ['上海', '全职', '设计部']" :key="item">{{ item }}</span>
  </SgoSpace>
</template>
`,fo=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSpaceCompact, SgoButton, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoSpaceCompact :size="size" aria-label="编辑操作"><SgoButton>复制</SgoButton><SgoButton>粘贴</SgoButton></SgoSpaceCompact>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,po=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoCheckbox, SgoSpaceCompact, SgoInput } from '../../src'

const locked = ref(false)
<\/script>

<template>
  <SgoCheckbox v-model="locked">禁用整组</SgoCheckbox>
  <SgoSpaceCompact :disabled="locked" orientation="vertical" aria-label="成员信息">
    <SgoInput aria-label="成员姓名" placeholder="成员姓名" />
    <SgoInput aria-label="联系电话" placeholder="联系电话" />
  </SgoSpaceCompact>
</template>
`,mo=`<script setup lang="ts">
import { SgoSpace } from '../../src'
<\/script>

<template>
  <SgoSpace orientation="vertical">
    <strong>品牌设计评审</strong>
    <span>周三 14:00 – 15:30</span>
    <span>三楼 · 海棠会议室</span>
  </SgoSpace>
</template>
`,ho=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoStatistic, SgoButton } from '../../src'
const orders = ref(975)
<\/script>
<template>
  <div class="orders">
    <SgoStatistic title="已完成项目" :value="orders" suffix="场" animated :duration="750" />
    <SgoButton variant="outlined" color="primary" @click="orders += 25">新增 25 场</SgoButton>
  </div>
</template>
<style scoped>
.orders {
  width: min(100%, 24rem);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
</style>
`,go=`<script setup lang="ts">
import { SgoStatistic } from '../../src'
<\/script>

<template>
  <SgoStatistic title="累计访问量" :value="128450" />
</template>
`,_o=`<script setup lang="ts">
import { SgoStatistic } from '../../src'
function formatDuration(value: number | string) {
  const seconds = Number(value)
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((unit) => String(unit).padStart(2, '0'))
    .join(':')
}
<\/script>
<template>
  <div class="metrics">
    <SgoStatistic title="运行时长" :value="4215" :formatter="formatDuration" />
    <SgoStatistic title="已用存储" :value="68.2">
      <template #suffix><span style="color: var(--sgo-color-text-secondary)">/ 100 GB</span></template>
    </SgoStatistic>
  </div>
</template>
<style scoped>
.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  width: 100%;
  gap: 1.5rem 2rem;
}
</style>
`,vo=`<script setup lang="ts">
import { SgoStatistic } from '../../src'
const amount = 12872.5
<\/script>
<template>
  <div class="metrics">
    <SgoStatistic title="人民币 · zh-CN" locale="zh-CN" :value="amount" :precision="2" prefix="¥" />
    <SgoStatistic title="欧元 · de-DE" locale="de-DE" :value="amount" :precision="2" suffix="€" />
    <SgoStatistic title="空格分组" animated group-separator=" " decimal-separator="," :value="amount" :precision="2" />
    <SgoStatistic title="不使用分组符" :value="amount" :precision="2" :use-grouping="false" />
  </div>
</template>
<style scoped>
.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  width: 100%;
  gap: 1.5rem 2rem;
}
</style>
`,yo=`<script setup lang="ts">
import { SgoCard, SgoStatistic } from '../../src'
<\/script>
<template>
  <div class="metrics">
    <SgoCard>
      <SgoStatistic
        title="销售额"
        :value="32715.8"
        prefix="¥"
        :precision="2"
        trend="up"
        change="较昨日 +8.4%"
      />
    </SgoCard>
    <SgoCard>
      <SgoStatistic title="退款率" :value="1.3" suffix="%" trend="down" change="较昨日 −0.2%" />
    </SgoCard>
    <SgoCard>
      <SgoStatistic title="活跃门店" :value="36" suffix="家" trend="flat" change="与昨日持平" />
    </SgoCard>
  </div>
</template>
<style scoped>
.metrics {
  width: 100%;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12.5rem), 1fr));
  grid-auto-rows: 1fr;
}
</style>
`,bo=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoStatistic, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoStatistic :size="size" title="活跃用户" :value="1276" suffix="人"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,xo=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoStatistic, SgoSwitch } from '../../src'
const busy = ref(false)
<\/script>
<template>
  <div class="states">
    <SgoSwitch v-model="busy">模拟加载</SgoSwitch>
    <div class="values">
      <SgoStatistic title="预估收入" prefix="¥" :value="null" :loading="busy" />
      <SgoStatistic title="已提现" prefix="¥" :value="0" :precision="2" :loading="busy" />
      <SgoStatistic title="可用余额" prefix="¥" :value="3820" :precision="2" :loading="busy" />
    </div>
  </div>
</template>
<style scoped>
.states {
  width: 100%;
  display: grid;
  justify-items: start;
  gap: 1.25rem;
}
.values {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  gap: 1.5rem;
}
</style>
`,So=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSteps, SgoSwitch } from '../../src'
const centered = ref(true)
const items = [
  { title: '提交申请', description: '周一 09:00' },
  { title: '部门审核', description: '等待审批' },
  { title: '归档', description: '自动归档' },
]
<\/script>

<template>
  <SgoSwitch v-model="centered">居中对齐</SgoSwitch>
  <SgoSteps :items="items" :model-value="1" :align-center="centered" />
</template>
`,Co=`<script setup lang="ts">
import { SgoSteps } from '../../src'
const items = [{ title: '填写信息' }, { title: '确认列表' }, { title: '完成' }]
<\/script>

<template>
  <SgoSteps :items="items" :model-value="1" />
</template>
`,wo=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSteps, SgoButton } from '../../src'
const items = [{ title: '填写资料' }, { title: '核对信息' }, { title: '提交申请' }]
const step = ref(0)
<\/script>

<template>
  <div class="workflow">
    <SgoSteps :current="step" variant="outlined" :items="items" />
    <div class="actions">
      <span role="status">{{ step === items.length ? '申请已提交' : '第 ' + (step + 1) + ' 步，共 3 步' }}</span>
      <SgoButton v-if="step === items.length" @click="step = 0">重新开始</SgoButton>
      <template v-else>
        <SgoButton :disabled="step === 0" @click="step--">上一步</SgoButton>
        <SgoButton color="primary" variant="solid" @click="step++">
          {{ step === items.length - 1 ? '提交' : '下一步' }}
        </SgoButton>
      </template>
    </div>
  </div>
</template>

<style scoped>
.workflow { width: 100% }
.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: .75rem;
  margin-top: 1.5rem;
}
.actions span { font-size: .875rem; color: var(--sgo-color-text-secondary) }
@media (max-width: 540px) {
  .actions span { width: 100%; text-align: center }
}
</style>
`,To=`<script setup lang="ts">
import { SgoSteps } from '../../src'
const items = [
  { title: '已列表', description: '09:30' },
  { title: '设备就绪', description: '10:20' },
  { title: '项目中', description: '11:00' },
  { title: '可编辑表格', description: '待结束' },
]
<\/script>

<template>
  <SgoSteps dot :items="items" :model-value="2" />
</template>
`,Eo=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSteps, SgoButton } from '../../src'
const failed = ref(true)
const items = [{ title: '生成报表' }, { title: '上传文件' }, { title: '发送通知' }]
<\/script>

<template>
  <SgoSteps :items="items" :model-value="failed ? 1 : 3" :status="failed ? 'error' : undefined" />
  <div class="result">
    <span role="status">{{ failed ? '上传超时，请重试' : '报表已发送' }}</span>
    <SgoButton @click="failed = !failed">{{ failed ? '重新上传' : '重置示例' }}</SgoButton>
  </div>
</template>

<style scoped>
.result { width: 100%; display: flex; flex-wrap: wrap; gap: .75rem; align-items: center;
  justify-content: center; margin-top: .5rem; font-size: .875rem; color: var(--sgo-color-text-secondary) }
</style>
`,Do=`<script setup lang="ts">
import { SgoSteps } from '../../src'
const items = [{ title: '填写资料' }, { title: '确认信息' }, { title: '提交申请' }]
import { Pencil, ClipboardCheck, Send } from '@lucide/vue'
const icons = [Pencil, ClipboardCheck, Send]
<\/script>
<template>
  <SgoSteps :items="items" :model-value="1">
    <template #icon="{ index }"><component :is="icons[index]" aria-hidden="true" /></template>
    <template #description="{ index }">{{ ['已保存', '请核对', '待提交'][index] }}</template>
  </SgoSteps>
</template>
`,Oo=`<script setup lang="ts">
import { SgoSteps } from '../../src'
const items = [{ title: '填写资料' }, { title: '确认信息' }, { title: '提交申请' }]
<\/script>
<template>
  <SgoSteps :items="items" :model-value="1" simple />
</template>
`,ko=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSteps, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoSteps :size="size" :items="[{title:'填写资料'},{title:'确认信息'},{title:'提交申请'}]" :model-value="1"/>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,Ao=`<script setup lang="ts">
import { SgoSteps } from '../../src'
<\/script>

<template>
  <SgoSteps
    orientation="vertical"
    :model-value="1"
    :items="[
      { title: '已读取文件', description: '共 120 行' },
      { title: '校验数据', description: '正在检查必填字段和重复记录' },
      { title: '导入数据', description: '校验通过后自动开始' },
    ]"
  />
</template>
`,jo=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch } from '../../src'
const enabled = ref(false)
<\/script>

<template>
  <SgoSwitch v-model="enabled">接收通知</SgoSwitch>
</template>
`,Mo=`<script setup lang="ts">
import { SgoSwitch } from '../../src'
<\/script>
<template>
  <SgoSwitch checked-children="开启" un-checked-children="已关闭">消息通知</SgoSwitch>
</template>
`,No=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch } from '../../src'

const enabled = ref(false)
const saving = ref(false)
const failed = ref(false)
const message = ref('')
let attempts = 0

async function save(next: boolean) {
  saving.value = true
  failed.value = false
  message.value = '正在保存'
  try {
    await new Promise(resolve => setTimeout(resolve, 800))
    if (++attempts === 1) throw new Error()
    message.value = next ? '通知已开启' : '通知已关闭'
  } catch {
    enabled.value = !next
    failed.value = true
    message.value = '保存失败，已恢复原值。请重新切换。'
  } finally {
    saving.value = false
  }
}
<\/script>

<template>
  <div class="notification">
    <SgoSwitch v-model="enabled" :loading="saving" @change="save">接收通知</SgoSwitch>
    <output :class="{ failed }" aria-live="polite">{{ message }}</output>
  </div>
</template>

<style scoped>
.notification{display:grid;justify-items:start;gap:.375rem}
output{min-height:1.5em;line-height:1.5;font-size:.875rem;color:var(--sgo-color-text-secondary)}
.failed{color:var(--sgo-color-danger)}
</style>
`,Po=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoSwitch, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const value = ref(true)
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoSwitch v-model="value" :size="size">自动保存</SgoSwitch>
    </div>
  </div>
</template>

<style scoped>
.size-demo { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1.25rem; width: 100% }
.sample { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; width: 100%; min-height: 2.5rem }
</style>
`,Fo=`<script setup lang="ts">
import { SgoSwitch } from '../../src'

<\/script>

<template>
  <SgoSwitch disabled>禁用 · 关闭</SgoSwitch>
  <SgoSwitch disabled :model-value="true">禁用 · 开启</SgoSwitch>
  <SgoSwitch loading>保存关闭状态</SgoSwitch>
  <SgoSwitch :model-value="true" loading>保存开启状态</SgoSwitch>
</template>
`,Io=`<script setup lang="ts">
import { SgoTable, type TableColumn } from '../../src'

const rows = [
  { id: 1, name: '设计规范', team: '设计组', count: 18 },
  { id: 2, name: '移动端适配', team: '前端组', count: 9 },
  { id: 3, name: '组件测试', team: '测试组', count: 26 },
  { id: 4, name: '图标整理', team: '设计组', count: 12 },
]
const columns: TableColumn[] = [
  { prop: 'name', label: '项目' },
  { prop: 'team', label: '团队' },
  { prop: 'count', label: '任务数', align: 'right' },
]
<\/script>
<template><SgoTable caption="团队任务" :data="rows" :columns="columns"></SgoTable></template>
`,Lo=`<script setup lang="ts">
import { SgoTable, type TableColumn } from '../../src'

import { ref, computed } from 'vue'
const current = ref<number | string | null>(1)
const rows = [
  { id: 1, name: '设计规范', team: '设计组', count: 18 },
  { id: 2, name: '移动端适配', team: '前端组', count: 9 },
  { id: 3, name: '组件测试', team: '测试组', count: 26 },
  { id: 4, name: '图标整理', team: '设计组', count: 12 },
]
const columns: TableColumn[] = [
  { prop: 'name', label: '项目' },
  { prop: 'team', label: '团队' },
  { prop: 'count', label: '任务数', align: 'right' },
]
const project = computed(() => rows.find((r) => r.id === current.value))
<\/script>
<template>
  <SgoTable
    highlight-current-row
    v-model:current-key="current"
    caption="团队任务"
    :data="rows"
    :columns="columns"
  ></SgoTable>
  <output v-if="project">{{ project.name }} · {{ project.count }} 项任务</output>
</template>
`,Ro=`<script setup lang="ts">
import { SgoTable, type TableColumn, SgoTag } from '../../src'

const rows = [
  { id: 1, name: '设计规范', team: '设计组', count: 18 },
  { id: 2, name: '移动端适配', team: '前端组', count: 9 },
  { id: 3, name: '组件测试', team: '测试组', count: 26 },
  { id: 4, name: '图标整理', team: '设计组', count: 12 },
]
const columns: TableColumn[] = [
  { prop: 'name', label: '项目' },
  { prop: 'team', label: '团队' },
  { prop: 'count', label: '任务数', align: 'right' },
]
<\/script>
<template>
  <SgoTable caption="团队任务" :data="rows" :columns="columns">
    <template #cell-team="{ value }">
      <SgoTag status="primary">{{ value }}</SgoTag>
    </template>
    <template #expand="{ row }">{{ row.name }} · {{ row.team }}维护，共 {{ row.count }} 项任务</template>
    <template #summary>任务合计 {{ rows.reduce((sum, row) => sum + row.count, 0) }} 项</template>
  </SgoTable>
</template>
`,zo=`<script setup lang="ts">
import { SgoTable, type TableColumn } from '../../src'

const rows = [
  { id: 1, name: '设计规范', team: '设计组', count: 18 },
  { id: 2, name: '移动端适配', team: '前端组', count: 9 },
  { id: 3, name: '组件测试', team: '测试组', count: 26 },
  { id: 4, name: '图标整理', team: '设计组', count: 12 },
]
const columns: TableColumn[] = [
  { prop: 'name', label: '项目', fixed: 'left', width: 120 },
  { prop: 'team', label: '团队' },
  { prop: 'count', label: '任务数', align: 'right', fixed: 'right', width: 90 },
]
<\/script>
<template>
  <SgoTable
    caption="团队任务"
    :data="rows"
    :columns="columns"
    min-width="54rem"
    max-height="10rem"
  ></SgoTable>
</template>
`,Bo=`<script setup lang="ts">
import { SgoTable, type TableColumn } from '../../src'
const columns: TableColumn[] = [
  { label: '团队', prop: 'team', group: '成员信息' },
  { label: '姓名', prop: 'name', group: '成员信息' },
  { label: '上午', prop: 'am', group: '列表' },
  { label: '下午', prop: 'pm', group: '列表' },
]
const rows = [
  { id: 1, team: '设计组', name: '林溪', am: '评审', pm: '走查' },
  { id: 2, team: '设计组', name: '王宁', am: '全天调休', pm: '' },
  { id: 3, team: '研发组', name: '陈晨', am: '开发', pm: '联调' },
]
function merge(row: Record<string, unknown>, column: TableColumn): [number, number] | undefined {
  if (column.prop === 'team' && row.team === '设计组') return row.id === 1 ? [2, 1] : [0, 0]
  if (row.id === 2 && column.group === '列表') return column.prop === 'am' ? [1, 2] : [0, 0]
}
<\/script>
<template>
  <SgoTable
    :columns="columns"
    :data="rows"
    :span-method="merge"
    bordered
    caption="团队列表"
    min-width="32rem"
  />
</template>
`,Vo=`<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue'
import { SgoTable, SgoInput, SgoButton, SgoSwitch, SgoConfigProvider, type TableColumn } from '../../src'

const states = ['待审核', '审核中', '已审核']
const sessions = ref(Array.from({ length: 18 }, (_, i) => ({
  id: 'ROW-' + (1024 + i), title:['界面设计','文档整理','功能测试'][i%3], host: ['林晓', '陈雨', '方岩'][i % 3],
  viewers: 1280 + i * 237, state: states[i % 3],
})))
const compact = ref(false)
const showViewers = ref(true)
const orderKeys = ref<string[]>([])
const widths = ref<Record<string, number>>({})
const selected = ref<(number | string)[]>([])
const columns = computed<TableColumn[]>(() => [
  { prop: 'id', label: '记录编号', width: 124, fixed: 'left' },
  { prop: 'title', label:'主题',width:132 },
  { prop: 'host', label: '成员', width: 160, minWidth: 120, resizable: true, ellipsis: true },
  { prop: 'state', label: '状态', width: 142, filterMultiple: true,
    filters: states.map(value => ({ value, label: value })) },
  ...(showViewers.value ? [{ prop: 'viewers', label: '数量', width: 124, sortable: true, align: 'right' as const }] : []),
  { prop: 'action', label: '操作', fixed: 'right', width: 144 },
])
const preferenceKey = 'sgo-demo-sessions-v1'
onMounted(() => {
  try {
    const prefs = JSON.parse(localStorage.getItem(preferenceKey) || '{}')
    if (Array.isArray(prefs.order)) orderKeys.value = prefs.order.filter((key:unknown)=>typeof key === "string")
    if (typeof prefs.showViewers === 'boolean') showViewers.value = prefs.showViewers
    if (Number.isFinite(prefs.width)) widths.value = { host: Math.min(600, Math.max(120, prefs.width)) }
  } catch { /* 存储不可用时保留默认布局。 */ }
})
watch([showViewers, widths, orderKeys], () => {
  try {
    localStorage.setItem(preferenceKey, JSON.stringify({ order: orderKeys.value, showViewers: showViewers.value, width: widths.value.host }))
  } catch { /* 隐私模式下仅在当前页面生效。 */ }
})
const editing = ref('')
const draft = ref('')
const viewers = ref('')
const error = ref('')
function edit(id: string) {
  const session = sessions.value.find(item => item.id === id)
  if (!session) return
  editing.value = id
  draft.value = session.host
  viewers.value = String(session.viewers)
  error.value = ''
}
function save() {
  const value = draft.value.trim()
  if (!value || value.length > 20) {
    error.value = '请填写 1 到 20 个字符'
    return
  }
  if (!/^\\d+$/.test(viewers.value) || !Number.isSafeInteger(Number(viewers.value))) {
    error.value = '数量须为非负安全整数'
    return
  }
  const session = sessions.value.find(item => item.id === editing.value)
  if (session) Object.assign(session,{host:value,viewers:Number(viewers.value)})
  editing.value = ''
}
<\/script>

<template>
  <SgoConfigProvider class="sessions" :compact="compact"
    :tokens="{ '--sgo-table-header-bg': 'var(--sgo-surface-subtle)' }">
    <div class="tools">
      <SgoSwitch v-model="compact">紧凑</SgoSwitch>
      <SgoSwitch v-model="showViewers" :disabled="!!editing">数量列</SgoSwitch>
      <SgoButton size="small" @click="widths = {}; showViewers = true; orderKeys = []">还原列</SgoButton>
      <output>已选 {{ selected.length }} 场</output>
    </div>
    <SgoTable reorderable v-model:column-order="orderKeys" v-model:column-widths="widths" v-model:selected-keys="selected"
      caption="可编辑表格" :columns="columns" :data="sessions" selection pagination :page-size="5">
      <template #cell-host="{ row }">
        <div v-if="editing === row.id" @keydown.esc="editing = ''" @keydown.enter.prevent="save">
          <SgoInput v-model="draft" aria-label="成员姓名" @update:model-value="error = ''" />
          <span v-if="error" role="alert">{{ error }}</span>
        </div>
        <span v-else>{{ row.host }}</span>
      </template>
      <template #cell-viewers="{ row }">
        <SgoInput v-if="editing === row.id" v-model="viewers" aria-label="数量"
          @update:model-value="error = ''" @keydown.esc="editing = ''" @keydown.enter.prevent="save" />
        <span v-else>{{ row.viewers }}</span>
      </template>
      <template #cell-action="{ row }">
        <template v-if="editing === row.id">
          <SgoButton size="small" type="primary" @click="save">保存</SgoButton>
          <SgoButton size="small" type="text" @click="editing = ''">取消</SgoButton>
        </template>
        <SgoButton v-else size="small" type="link" :disabled="!!editing" @click="edit(String(row.id))">编辑</SgoButton>
      </template>
    </SgoTable>
  </SgoConfigProvider>
</template>

<style scoped>
.sessions{width:100%;min-width:0;background:var(--sgo-color-bg-container)}
.tools{display:flex;flex-wrap:wrap;gap:var(--sgo-spacing-lg);align-items:center;padding:var(--sgo-spacing-lg)}
output{margin-inline-start:auto;color:var(--sgo-color-text-secondary)}
[role=alert]{color:var(--sgo-color-danger-text);font-size:var(--sgo-caption-font-size)}
</style>
`,Ho=`<script setup lang="ts">
import { SgoTable, SgoButton, SgoInput, type TableColumn } from '../../src'
import { ref, computed, watch } from 'vue'
const keyword = ref(''),
  page = ref(1),
  keys = ref<(string | number)[]>([])
const filters = ref<Record<string, string>>({})
function resetFilters() {
  keyword.value = ''
  filters.value = {}
  page.value = 1
}
const rooms = ['设计组', '开发组']
const rows = [
  ['界面设计', '林晓', '09:00'],
  ['文档整理', '陈雨', '10:30'],
  ['功能测试', '方岩', '12:00'],
  ['需求分析', '林晓', '14:00'],
  ['主题调整', '陈雨', '16:00'],
  ['示例编写', '方岩', '18:00'],
  ['代码审查', '林晓', '20:00'],
  ['版本发布', '陈雨', '22:00'],
].map(([name, host, time], id) => ({ id, name, host, time, room: rooms[id % 2], cancelled:id===7 }))
const matches = computed(() => rows.filter(r=>[r.name,r.host,r.room].some(v=>v.includes(keyword.value.trim()))))
const selected = computed(() => rows.filter(row => keys.value.includes(row.id)).map(row => row.name))
watch(keyword, () => {
  page.value = 1
})
const columns: TableColumn[] = [
  { prop:'time',label:'开始',sortable:true,width:90 },
  { prop:'name',label:'记录' },
  { prop:'host',label:'成员' },
  { prop:'room',label:'分组',filters:rooms.map(value=>({label:value,value})) },
]
<\/script>
<template>
  <SgoInput v-model="keyword" clearable placeholder="搜索记录、成员或分组" aria-label="搜索分页列表" />
  <SgoButton :disabled="!keyword && !filters.room" @click="resetFilters">重置筛选</SgoButton>
  <div v-if="keys.length" class="selection">
    <output>已选 {{ keys.length }} 场 · {{ selected.join('、') }}</output>
    <SgoButton variant="text" color="primary" @click="keys = []">清除选择</SgoButton>
  </div>
  <SgoTable
    :data="matches"
    :columns="columns"
    selection
    :selectable="row => !row.cancelled"
    v-model:filters="filters"
    v-model:selected-keys="keys"
    pagination
    v-model:page="page"
    :page-size="3"
    min-width="30rem"
    caption="分页列表"
  >
    <template #cell-name="{ row }">{{row.name}}{{row.cancelled ? '（已取消）' : ''}}</template>
    <template #empty>没有符合条件的记录</template>
  </SgoTable>
</template>
<style scoped>
.selection {
  display: flex;
  width: 100%;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .5rem;
  padding: .25rem .75rem;
  background: var(--sgo-color-primary-bg);
  border-radius: var(--sgo-border-radius);
  font-size: .875rem;
}
</style>
`,Uo=`<script setup lang="ts">
import { SgoTable, type TableColumn, SgoRadioGroup, SgoRadio, type SgoSize } from '../../src'
import { ref } from 'vue'
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
const rows = [
  { id: 1, name: '设计规范', team: '设计组', count: 18 },
  { id: 2, name: '移动端适配', team: '前端组', count: 9 },
  { id: 3, name: '组件测试', team: '测试组', count: 26 },
  { id: 4, name: '图标整理', team: '设计组', count: 12 },
]
const columns: TableColumn[] = [
  { prop: 'name', label: '项目' },
  { prop: 'team', label: '团队' },
  { prop: 'count', label: '任务数', align: 'right' },
]
<\/script>
<template>
  <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="表格尺寸">
      <SgoRadio v-for="(text, key) in sizes" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  <SgoTable caption="团队任务" :data="rows" :columns="columns" :size="size"></SgoTable>
</template>
`,Wo=`<script setup lang="ts">
import { SgoTable, type TableColumn } from '../../src'

const rows = [
  { id: 1, name: '设计规范', team: '设计组', count: 18 },
  { id: 2, name: '移动端适配', team: '前端组', count: 9 },
  { id: 3, name: '组件测试', team: '测试组', count: 26 },
  { id: 4, name: '图标整理', team: '设计组', count: 12 },
]
const columns: TableColumn[] = [
  { prop: 'name', label: '项目' },
  {
    prop: 'team',
    label: '团队',
    filters: [
      { label: '设计组', value: '设计组' },
      { label: '前端组', value: '前端组' },
      { label: '测试组', value: '测试组' },
    ],
  },
  { prop: 'count', label: '任务数', align: 'right', sortable: true, sortDirections:['descend','ascend'] },
]
<\/script>
<template><SgoTable caption="团队任务" :data="rows" :columns="columns"></SgoTable></template>
`,Go=`<script setup lang="ts">
import { SgoLoading, SgoTable, type TableColumn, SgoSwitch } from '../../src'
import { ref } from 'vue'
const busy = ref(false)
const populated = ref(false)
const rows = [{id:1,name:'设计规范',team:'设计组',count:18},{id:2,name:'移动端适配',team:'前端组',count:9}]

const columns: TableColumn[] = [
  { prop: 'name', label: '项目' },
  { prop: 'team', label: '团队' },
  { prop: 'count', label: '任务数', align: 'right' },
]
<\/script>
<template>
  <SgoSwitch v-model="populated">保留上次结果</SgoSwitch>
  <SgoSwitch v-model="busy">加载中</SgoSwitch>
  <SgoTable caption="团队任务" :data="populated ? rows : []" :columns="columns" :loading="busy" min-width="30rem">
    <template #loading><SgoLoading text="正在读取团队任务" /></template>
  </SgoTable>
</template>
`,Ko=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, SgoTable, type TableColumn } from '../../src'

const header = ref(true)
const hover = ref(true)
const rows = [
  { id: 1, name: '设计规范', team: '设计组', count: 18 },
  { id: 2, name: '移动端适配', team: '前端组', count: 9 },
  { id: 3, name: '组件测试', team: '测试组', count: 26 },
  { id: 4, name: '图标整理', team: '设计组', count: 12 },
]
const columns: TableColumn[] = [
  { prop: 'name', label: '项目' },
  { prop: 'team', label: '团队' },
  { prop: 'count', label: '任务数', align: 'right' },
]
<\/script>
<template>
  <SgoSwitch v-model="header">表头</SgoSwitch>
  <SgoSwitch v-model="hover">悬停高亮</SgoSwitch>
  <SgoTable :show-header="header" :row-hoverable="hover" caption="团队任务" :data="rows" :columns="columns" stripe bordered show-index></SgoTable>
</template>
`,qo=`<script setup lang="ts">
import {ref} from 'vue'
const open=ref([1])
import { SgoTable } from '../../src'
const rows=[{id:1,name:'产品中心',children:[{id:3,name:'设计组'}]},{id:2,name:'研发中心',hasChildren:true}]
async function load(){
 await new Promise(resolve=>setTimeout(resolve,500))
 return [{id:4,name:'前端组'},{id:5,name:'测试组'}]
}
<\/script>
<template>
<SgoTable :data="rows" children-key="children" :load-children="load" v-model:tree-keys="open" :columns="[{prop:'name',label:'部门'},{prop:'id',label:'编号',align:'right'}]"/>
</template>
`,Jo=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTable, type TableColumn } from '../../src'
const selected = ref<(string | number)[]>([])
const rows = Array.from({length:10000}, (_, i) => ({
  id: i + 1, code: 'ROW-' + String(i + 1).padStart(5, '0'), count: (i * 31) % 97 + 1,
}))
const columns: TableColumn[] = [
  { prop:'code', label:'记录编号', sortable:true },
  { prop:'count', label:'数量', align:'right', sortable:true },
]
<\/script>
<template>
  <SgoTable v-model:selected-keys="selected" virtual :row-height="40" :max-height="280" :min-width="320"
    caption="历史项目记录" selection :data="rows" :columns="columns" />
  <output>共 {{ rows.length }} 场，已选 {{ selected.length }} 场</output>
</template>
`,Yo=`<script setup lang="ts">
import { SgoTabs } from '../../src'
const items = [
  { value: 'week', label: '近一周', content: '项目 128 场' },
  { value: 'month', label: '近一月', content: '项目 546 场' },
]
<\/script>
<template>
  <SgoTabs :items="items" tab-placement="bottom" centered />
  <SgoTabs :items="items" tab-placement="end" />
</template>
`,Xo=`<script setup lang="ts">
import { ref } from 'vue'
import { Plus, RotateCcw } from '@lucide/vue'
import { SgoButton, SgoTabs } from '../../src'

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
<\/script>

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
`,Zo=`<script setup lang="ts">
import { SgoTabs } from '../../src'
const items = [
  { value: 'all', label: '全部', content: '共有 18 条记录' },
  { value: 'draft', label: '草稿', content: '3 条待发布' },
  { value: 'done', label: '已发布', content: '15 条已发布' },
]
<\/script>

<template>
  <SgoTabs :items="items" />
</template>
`,Qo=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, SgoTabs } from '../../src'
const bordered = ref(true)
const items = [
  { value: 'all', label: '全部', content: '共有 18 条记录' },
  { value: 'draft', label: '草稿', content: '3 条待发布' },
  { value: 'done', label: '已发布', content: '15 条已发布' },
]
<\/script>

<template>
  <SgoSwitch v-model="bordered">显示外框</SgoSwitch>
  <SgoTabs :items="items" variant="card" :bordered="bordered" />
</template>
`,$o=`<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { SgoTabs, SgoDialog, SgoInput, SgoButton } from '../../src'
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
<\/script>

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
`,es=`<script setup lang="ts">
import { SgoTabs, SgoInput } from '../../src'

const items=[
  {value:1,label:'资料',content:'团队资料'},
  {value:2,label:'权限',content:'成员权限'},
  {value:3,label:'通知',content:'通知设置'}
]
<\/script>
<template>
  <SgoTabs v-for="destroy in [false,true]" :key="String(destroy)" :items="items" lazy :destroy-on-hidden="destroy">
    <template #default="{item}">
      <label>{{destroy?'离开时销毁':'保留草稿'}} · {{item.label}}
        <SgoInput width="100%" :aria-label="item.label" :placeholder="item.label" />
      </label>
    </template>
  </SgoTabs>
</template>
`,ts=`<script setup lang="ts">
import { SgoTabs } from '../../src'
const items = [
  { value: 'all', label: '全部', content: '共有 18 条记录' },
  { value: 'draft', label: '草稿', content: '3 条待发布' },
  { value: 'done', label: '已发布', content: '15 条已发布' },
]
<\/script>

<template>
  <SgoTabs :items="items" position="left" lazy>
    <template #default="{ item }"
      ><strong>{{ item.label }}</strong
      ><br />{{ item.content }}</template
    >
  </SgoTabs>
</template>
`,ns=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoTabs, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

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
`,rs=`<script setup lang="ts">
import { SgoTabs } from '../../src'

const items=[
  {value:1,label:'资料',content:'团队资料'},
  {value:2,label:'权限',content:'成员权限',disabled:true},
  {value:3,label:'通知',content:'通知设置'}
]
<\/script>
<template>
  <SgoTabs :items="items" stretch/>
</template>
`,is=`<script setup lang="ts">
import { SgoTag } from '../../src'
<\/script>

<template>
  <SgoTag href="https://vuejs.org/" target="_blank">Vue 文档 ↗</SgoTag>
  <SgoTag>草稿</SgoTag>
  <SgoTag status="primary">进行中</SgoTag>
  <SgoTag status="success">已发布</SgoTag>
  <SgoTag status="warning">待确认</SgoTag>
  <SgoTag status="danger">已拒绝</SgoTag>
  <SgoTag status="info">已归档</SgoTag>
</template>
`,as=`<script setup lang="ts">
import { GitBranch, ShieldCheck } from '@lucide/vue'
import { SgoTag } from '../../src'
const branch = 'feature/2026-accessibility-improvements'
<\/script>
<template>
  <SgoTag color="#6353bc" variant="solid"
    ><template #icon><ShieldCheck /></template>已验证</SgoTag
  >
  <SgoTag max-width="12rem" :title="branch"
    ><template #icon><GitBranch /></template>{{ branch }}</SgoTag
  >
</template>
`,os=`<script setup lang="ts">
import { SgoTag } from '../../src'
<\/script>

<template>
  <SgoTag status="primary">柔和</SgoTag>
  <SgoTag status="primary" variant="outlined">描边</SgoTag>
  <SgoTag status="primary" variant="solid">实心</SgoTag>
  <SgoTag status="primary" :bordered="false">无边框</SgoTag>
  <SgoTag status="primary" round>胶囊</SgoTag>
</template>
`,ss=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTag } from '../../src'
const filters = ref([
  { name: '设计', checked: true },
  { name: '研发', checked: false },
  { name: '测试', checked: true },
])
<\/script>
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
`,cs=`<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus, CircleX } from '@lucide/vue'
import { SgoButton, SgoInput, SgoTag } from '../../src'
const tags = ref(['设计', '前端', '测试'])
const draft = ref('')
const duplicate = computed(() => tags.value.includes(draft.value.trim()))
function add() {
  const name = draft.value.trim()
  if (!name || duplicate.value) return
  tags.value.push(name)
  draft.value = ''
}
<\/script>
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
`,ls=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoTag, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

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
`,us=`<script setup lang="ts">
import { SgoText } from '../../src'
<\/script>
<template>
  <SgoText>项目概览</SgoText>
  <SgoText type="secondary">更新于 10 分钟前</SgoText>
</template>
`,ds=`<script setup lang="ts">
import { SgoText } from '../../src'
<\/script>
<template>
  <SgoText tag="strong">当前版本</SgoText>
  <SgoText type="success">已发布</SgoText>
  <SgoText type="warning">待审核</SgoText>
  <SgoText type="danger">发布失败</SgoText>
  <SgoText type="secondary">草稿</SgoText>
</template>
`,fs=`<script setup lang="ts">
import { SgoText } from '../../src'
<\/script>
<template>
  <SgoText tag="p" width="22rem" :line-clamp="2" expandable
    >全局配置可以统一管理组件的尺寸、语言和主题。嵌套提供器只覆盖当前区域指定的配置，其余选项继续继承上层设置。组件上显式设置的尺寸优先于全局尺寸。</SgoText
  >
</template>
`,ps=`<script setup lang="ts">
import { SgoText, SgoTooltip } from '../../src'
const name = '设计系统组件库使用规范与无障碍验收清单.pdf'
<\/script>
<template>
  <SgoTooltip :content="name"
    ><SgoText truncated :width="200" tabindex="0">{{ name }}</SgoText></SgoTooltip
  >
</template>
`,ms=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoText, SgoRadioGroup, SgoRadio, type SgoSize } from '../../src'

const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

<template>
  <div class="size-demo">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(label, key) in sizes" :key="String(key)" :value="key">{{ label }}</SgoRadio>
    </SgoRadioGroup>
    <div class="sample">
      <SgoText :size="size">组件使用指南</SgoText>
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
`,hs=`<script setup lang="ts">
import { SgoText } from '../../src'
<\/script>
<template>
  <SgoText tag="strong">重要提示</SgoText>
  <SgoText tag="em">特别说明</SgoText>
  <SgoText tag="mark">匹配结果</SgoText>
  <SgoText tag="del">旧版</SgoText>
  <SgoText tag="ins">新版</SgoText>
  <SgoText tag="code">npm install sgo-ui</SgoText>
</template>
`,gs=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTimePicker } from '../../src'
const value = ref<string | null>(null)
<\/script>

<template>
  <SgoTimePicker v-model="value" aria-label="时间选择" />
  <output>{{ value ?? '尚未选择' }}</output>
</template>
`,_s=`<script setup lang="ts">
import { SgoTimePicker } from '../../src'
import { ref } from 'vue'
const time = ref<string | null>(null)
<\/script>
<template>
  <SgoTimePicker
    v-model="time"
    default-time="11:30:00"
    :disabled-hours="() => [12, 13]"
    :disabled-minutes="(h) => (h === 11 ? [31, 32, 33] : [])"
    :disabled-seconds="(h, m) => (h === 11 && m === 30 ? [1, 2, 3] : [])"
    aria-label="预约时间"
  />
</template>
`,vs=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTimePicker, SgoButton } from '../../src'
const open = ref(false)
<\/script>
<template>
  <SgoButton @click="open = true">打开面板</SgoButton>
  <SgoTimePicker v-model:open="open" placement="topRight" :show-now="false" :allow-clear="false" aria-label="预约时间" />
  <output>{{ open ? '已展开' : '已关闭' }}</output>
</template>
`,ys=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTimePicker } from '../../src'
const value = ref<string | null>('09:30:15')
<\/script>

<template>
  <SgoTimePicker v-model="value" aria-label="时间选择" min="09:00:00" max="18:00:00" :second-step="15" />
</template>
`,bs=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTimePicker } from '../../src'
const value = ref<string | null>('09:30')
<\/script>

<template>
  <SgoTimePicker v-model="value" aria-label="时间选择" :show-seconds="false" :minute-step="15" />
</template>
`,xs=`<script setup lang="ts">
import { SgoTimePicker } from '../../src'
import { ref } from 'vue'
const period = ref<string[] | null>(['09:00', '11:30'])
<\/script>
<template>
  <SgoTimePicker
    v-model="period"
    mode="range"
    :show-seconds="false"
    :minute-step="15"
    aria-label="会议时段"
  />
  <output>{{ period?.join(' 至 ') }}</output>
</template>
`,Ss=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTimePicker, SgoRadioGroup, SgoRadio, type SgoSize } from '../../src'
const value = ref<string | null>('09:30:15')
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>

<template>
  <div style="width: 100%">
    <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="示例尺寸">
      <SgoRadio v-for="(text, key) in sizes" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  </div>
  <SgoTimePicker v-model="value" aria-label="时间选择" :size="size" />
</template>
`,Cs=`<script setup lang="ts">
import { SgoTimePicker } from '../../src'
<\/script>
<template>
  <label>
    只读
    <SgoTimePicker readonly model-value="09:30:00" />
  </label>
  <label>
    禁用
    <SgoTimePicker disabled model-value="16:15:00" />
  </label>
</template>
`,ws=`<script setup lang="ts">
import { SgoTimeline, SgoTimelineItem } from '../../src'
<\/script>
<template>
  <SgoTimeline aria-label="会议日程">
    <SgoTimelineItem time="09:00" title="签到入场" />
    <SgoTimelineItem time="09:30" title="产品演示" />
    <SgoTimelineItem time="10:15" title="现场问答" />
  </SgoTimeline>
</template>
`,Ts=`<script setup lang="ts">
import { SgoTimeline, SgoTag, type TimelineEntry } from '../../src'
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
<\/script>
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
`,Es=`<script setup lang="ts">
import { SgoTimeline, SgoTimelineItem } from '../../src'
<\/script>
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
`,Ds=`<script setup lang="ts">
import { SgoTimeline, SgoTimelineItem } from '../../src'
<\/script>
<template>
  <SgoTimeline orientation="horizontal" aria-label="展览日程">
    <SgoTimelineItem time="6 月 1 日" title="开放报名" />
    <SgoTimelineItem time="6 月 15 日" title="作品征集" />
    <SgoTimelineItem time="7 月 5 日" title="专家评审" />
    <SgoTimelineItem time="7 月 12 日" title="成果展览" />
  </SgoTimeline>
</template>
`,Os=`<script setup lang="ts">
import { SgoTimeline, SgoSwitch } from '../../src'
import { ref } from 'vue'
const items = [
  { id: 1, time: '08:20', title: '成员签到', content: '设计组' },
  { id: 2, time: '11:45', title: '检查完成', content: '文档与附件齐全' },
  { id: 3, time: '15:10', title: '正式开始', content: '界面设计', status: 'success' },
] as const
const reverse = ref(true)
<\/script>
<template>
  <SgoSwitch v-model="reverse">最新在前</SgoSwitch>
  <SgoTimeline :items="items" :reverse="reverse" aria-label="项目记录" time-position="opposite" title-span="7em" variant="outlined" />
</template>
`,ks=`<script setup lang="ts">
import { SgoTimeline, SgoButton, SgoSpaceCompact } from '../../src'
import { ref } from 'vue'
const items = [
  { time: '3 月 5 日', title: '需求评审', content: '确认第一版功能范围' },
  { placement:'start', time: '3 月 12 日', title: '原型验证', content: '完成首轮可用性测试' },
  { time: '3 月 20 日', title: '灰度上线', content: '面向首批用户开放' },
  { time: '3 月 28 日', title: '正式发布', content: '所有用户均可使用', status: 'success' },
] as const
const modes = { left: '靠左', alternate: '交错', right: '靠右' }
const mode = ref<keyof typeof modes>('alternate')
<\/script>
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
`,As=`<script setup lang="ts">
import { SgoTimeline, SgoButton } from '../../src'
import { ref } from 'vue'
const done = ref(false)
const checks = [
  { id: 1, title: '资料已提交', time: '09:15' },
  { id: 2, title: '系统校验通过', time: '09:16' },
]
const approved = { id: 3, title: '审核通过', time: '10:20', status: 'success' } as const
<\/script>
<template>
  <SgoButton variant="outlined" color="primary" @click="done = !done">{{ done ? '重置示例' : '模拟审核通过' }}</SgoButton>
  <SgoTimeline
    :items="done ? [...checks, approved] : checks"
    :pending="done ? false : '等待人工审核'"
    aria-label="申请进度"
  />
</template>
`,js=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoRadioGroup, SgoRadio, SgoTimeline, SgoTimelineItem, type SgoSize } from '../../src'
const size = ref<SgoSize>('medium')
const sizes = { small: '小号', medium: '中号', large: '大号' }
<\/script>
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
`,Ms=`<script setup lang="ts">
import { SgoTimeline, SgoTimelineItem } from '../../src'
import { CircleCheck, TriangleAlert, CircleX } from '@lucide/vue'
<\/script>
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
`,Ns=`<script setup lang="ts">
import { SgoTooltip, SgoButton } from '../../src'
<\/script>
<template>
  <SgoTooltip placement="topLeft" title="默认对齐"><SgoButton>边缘对齐</SgoButton></SgoTooltip>
  <SgoTooltip placement="topLeft" :arrow="{ pointAtCenter:true }" color="#94492b" title="中心对齐">
    <SgoButton>指向按钮中心</SgoButton>
  </SgoTooltip>
  <SgoTooltip :arrow="false" :offset="6" :max-width="180" :auto-adjust-overflow="false">
    <SgoButton>固定方向</SgoButton>
    <template #title>关闭自动调整后，靠近窗口边缘时可能被裁切。</template>
  </SgoTooltip>
</template>
`,Ps=`<script setup lang="ts">
import { SgoTooltip, SgoButton } from '../../src'

<\/script>

<template>
  <SgoTooltip content="仅保存草稿，不发布"><SgoButton>保存草稿</SgoButton></SgoTooltip>
</template>
`,Fs=`<script setup lang="ts">
import { SgoTooltip } from '../../src'
const names=['短标题','跨区域协作平台年度服务项目补充说明']
<\/script>

<template>
  <SgoTooltip v-for="name in names" :key="name" tabindex="0" overflow-only :content="name"
    style="max-width:9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{{ name }}</SgoTooltip>
</template>
`,Is=`<script setup lang="ts">
import { SgoTooltip, SgoButton, type SgoPlacement } from '../../src'
const positions: SgoPlacement[] = [
  'topLeft','top','topRight','leftTop','rightTop','left','right',
  'leftBottom','rightBottom','bottomLeft','bottom','bottomRight'
]
<\/script>
<template>
  <div class="positions">
    <SgoTooltip v-for="position in positions" :key="position" :placement="position" :title="position">
      <SgoButton block>{{ position }}</SgoButton>
    </SgoTooltip>
  </div>
</template>
<style scoped>
.positions { display:grid; grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:min(100%,26rem);margin:auto;container-type:inline-size }
.positions > :nth-child(5),.positions > :nth-child(7),.positions > :nth-child(9){grid-column:3}
@container (max-width: 340px) {
  .positions :deep(.sgo-button) {padding-inline:0;font-size:11px;white-space:normal;overflow-wrap:anywhere}
}
</style>
`,Ls=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTooltip, SgoButton } from '../../src'
const open=ref(false)
<\/script>

<template>
  <SgoTooltip trigger="click" effect="light" content="每小时同步一次"><SgoButton>同步频率</SgoButton></SgoTooltip>
  <SgoTooltip trigger="manual" v-model:open="open" content="已开启提醒">
    <SgoButton @click="open=!open">切换提醒</SgoButton>
  </SgoTooltip>
</template>
`,Rs=`<script setup lang="ts">
import { SgoTooltip, SgoButton } from '../../src'
<\/script>
<template>
  <SgoTooltip :trigger="['focus','contextMenu']" title="按 Esc 收起">
    <SgoButton>聚焦或右键</SgoButton>
  </SgoTooltip>
  <SgoTooltip :mouse-enter-delay="0.5" :mouse-leave-delay="0.3" title="停留半秒后显示">
    <SgoButton>延迟提示</SgoButton>
  </SgoTooltip>
</template>
`,zs=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTree } from '../../src'
const nodes = [
  {value:1,label:'产品中心',children:[
    {value:2,label:'产品设计',children:[{value:3,label:'交互设计'},{value:4,label:'视觉设计'}]},
    {value:5,label:'用户研究',disabled:true}
  ]},
  {value:6,label:'技术中心',children:[{value:7,label:'平台研发'},{value:8,label:'基础架构'}]}
]
const current=ref<number|null>(null)
<\/script>

<template>
  <SgoTree v-model="current" :options="nodes" :default-expanded-keys="[2]" aria-label="部门" />
  <output>当前编号 {{current ?? '未选择'}}</output>
</template>
`,Bs=`<script setup lang="ts">
import { ref } from 'vue'
import { Star, Pencil } from '@lucide/vue'
import { SgoTree, SgoButton, SgoIcon, useMessageBox, editTree, type TreeNode, type TreeKey } from '../../src'
const nodes = ref<TreeNode[]>([
  {
    value: 1,
    label: '产品中心',
    children: [
      {
        value: 2,
        label: '产品设计',
        children: [
          { value: 3, label: '交互设计' },
          { value: 4, label: '视觉设计' },
        ],
      },
      { value: 5, label: '用户研究', disabled: true },
    ],
  },
  {
    value: 6,
    label: '技术中心',
    children: [
      { value: 7, label: '平台研发' },
      { value: 8, label: '基础架构' },
    ],
  },
])
const favorites = ref(new Set<TreeKey>())
const box = useMessageBox()
function toggle(key: TreeKey) {
  if (favorites.value.has(key)) favorites.value.delete(key)
  else favorites.value.add(key)
}
async function rename(node: TreeNode) {
  const label = await box.prompt('部门名称', {
    title: '重命名部门',
    initialValue: node.label,
    validate: (value) => (value.trim() ? undefined : '请输入部门名称'),
  })
  if (label !== null)
    nodes.value = editTree(nodes.value, node.value, (item) => [{ ...item, label: label.trim() }])
}
<\/script>
<template>
  <SgoTree :options="nodes" expand-all actions-trigger="hover" aria-label="部门目录" width="24rem">
    <template #default="{ node }">
      {{ node.label }}
      <SgoIcon v-if="favorites.has(node.value)" status="warning" label="已收藏"
        ><Star fill="currentColor"
      /></SgoIcon>
    </template>
    <template #actions="{ node, disabled }">
      <template v-if="!disabled">
        <SgoButton variant="text"
          :aria-label="'收藏' + node.label"
          :aria-pressed="favorites.has(node.value)"
          @click="toggle(node.value)"
        >
          <Star :fill="favorites.has(node.value) ? 'currentColor' : 'none'" />
        </SgoButton>
        <SgoButton variant="text"
          :aria-label="'重命名' + node.label"
          :icon="Pencil"
          @click="rename(node)"
        />
      </template>
    </template>
  </SgoTree>
</template>
`,Vs=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTree, SgoButton } from '../../src'
const nodes = [
  {value:1,label:'产品中心',children:[
    {value:2,label:'产品设计',children:[{value:3,label:'交互设计'},{value:4,label:'视觉设计'}]},
    {value:5,label:'用户研究',disabled:true}
  ]},
  {value:6,label:'技术中心',children:[{value:7,label:'平台研发'},{value:8,label:'基础架构'}]}
]
const keys=ref([2])
<\/script>

<template>
  <SgoTree :options="nodes" auto-expand-parent accordion v-model:expanded-keys="keys" aria-label="部门目录"/>
  <SgoButton @click="keys=[]">收起全部</SgoButton>
</template>
`,Hs=`<script setup lang="ts">
import { SgoTree } from '../../src'
const nodes=[{value:1,label:'项目文件',isLeaf:false}]
let attempt=0
async function load(){
  await new Promise(resolve=>setTimeout(resolve,400))
  if(!attempt++) throw new Error('加载失败')
  return [{value:2,label:'设计规范'},{value:3,label:'版本记录'}]
}
<\/script>

<template>
  <SgoTree :options="nodes" :load="load" show-icon aria-label="远程目录"/>
</template>
`,Us=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTree } from '../../src'
const nodes = [
  {value:1,label:'产品中心',children:[
    {value:2,label:'产品设计',children:[{value:3,label:'交互设计'},{value:4,label:'视觉设计'}]},
    {value:5,label:'用户研究',disabled:true}
  ]},
  {value:6,label:'技术中心',children:[{value:7,label:'平台研发'},{value:8,label:'基础架构'}]}
]
const keys=ref([3])
<\/script>

<template>
  <SgoTree v-model:checked-keys="keys" :options="nodes" checkable expand-all show-line aria-label="权限"/>
  <output>已勾选 {{ keys.join('、') || '无' }}</output>
</template>
`,Ws=`<script setup lang="ts">
import { Search } from '@lucide/vue'
import { ref } from 'vue'
import { SgoInput, SgoTree } from '../../src'
const nodes = [
  {value:1,label:'产品中心',children:[
    {value:2,label:'产品设计',children:[{value:3,label:'交互设计'},{value:4,label:'视觉设计'}]},
    {value:5,label:'用户研究',disabled:true}
  ]},
  {value:6,label:'技术中心',children:[{value:7,label:'平台研发'},{value:8,label:'基础架构'}]}
]
const query=ref('设计')
<\/script>

<template>
  <div style="display:grid;gap:.5rem;width:20rem;max-width:100%;grid-template-columns:minmax(0,1fr)">
    <SgoInput v-model="query" placeholder="搜索部门" clearable width="100%" aria-label="搜索部门">
      <template #prefix><Search/></template>
    </SgoInput>
    <SgoTree :options="nodes" :query="query" show-icon show-line aria-label="组织"/>
  </div>
</template>
`,Gs=`<script setup lang="ts">
import {ref} from 'vue'
import {SgoTree,SgoButton} from '../../src'
const initial=[
  {id:1,name:'需求',items:[{id:2,name:'评审'},{id:3,name:'排期'}]},
  {id:4,name:'开发'},
  {id:5,name:'验收'}
]
const nodes=ref(initial)
<\/script>

<template>
  <SgoTree v-model:options="nodes" :field-names="{label:'name',value:'id',children:'items'}"
    draggable expand-all show-line aria-label="项目阶段"/>
  <div class="sort-result">
    <output aria-live="polite">顶层顺序 {{ nodes.map(n=>n.name).join(' → ') }}</output>
    <SgoButton @click="nodes=initial">恢复顺序</SgoButton>
  </div>
</template>
<style scoped>
.sort-result{display:flex;gap:.75rem;align-items:center;flex-wrap:wrap;width:100%;font-size:.875rem}
.sort-result output{margin:0;overflow-wrap:anywhere}
</style>
`,Ks=`<script setup lang="ts">
import { SgoTree } from '../../src'
const nodes = [
  {value:1,label:'产品中心',children:[
    {value:2,label:'产品设计',children:[{value:3,label:'交互设计'},{value:4,label:'视觉设计'}]},
    {value:5,label:'用户研究',disabled:true}
  ]},
  {value:6,label:'技术中心',children:[{value:7,label:'平台研发'},{value:8,label:'基础架构'}]}
]
<\/script>

<template>
  <SgoTree :options="nodes" :selectable="false" checkable check-strictly :default-checked-keys="[3]" default-expand-all aria-label="独立授权"/>
</template>
`,qs=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTree } from '../../src'
const nodes=[{label:'产品部',value:1,children:[{label:'设计组',value:2},{label:'研发组',value:3}]},{label:'市场部',value:4}]
const keys=ref([2])
<\/script>

<template>
  <SgoTree v-model="keys" :options="nodes" multiple expand-all aria-label="选择多个部门" />
  <output>已选编号 {{ keys.join('、') || '无' }}</output>
</template>
`,Js=`<script setup lang="ts">
import { SgoTree } from '../../src'
const nodes=Array.from({length:5000},(_,value)=>({label:'项目 '+value,value}))
<\/script>

<template>
  <SgoTree aria-label="项目目录" virtual :options="nodes" :height="216" show-icon/>
</template>
`,Ys=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from '../../src'

const nodes = [
  { label:'研发中心', value:'研发中心', children:[
    { label:'平台组', value:'平台组' },
    { label:'应用组', value:'应用组' }
  ]},
  { label:'市场中心', value:'市场中心', children:[
    { label:'推广组', value:'推广组' }
  ]}
]
const selected = ref<string[]>(['平台组'])
<\/script>

<template>
  <SgoTreeSelect v-model="selected" :options="nodes" checkable expand-all clearable
    placeholder="联动勾选" aria-label="联动勾选"/>
  <output>已选 {{ selected.join("、") || "无" }}</output>
</template>
`,Xs=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from '../../src'
const nodes = [
  {label:'华东',value:1,children:[{label:'运营组',value:2},{label:'销售组',value:3}]},
  {label:'华南',value:4,children:[{label:'运营组',value:5}]}
]
const value = ref(2)
const expanded = ref([1,4])
<\/script>
<template>
  <SgoTreeSelect v-model="value" v-model:expanded-keys="expanded" :options="nodes"
    leaf-only show-path :disabled-keys="[3]" clearable aria-label="所属区域"/>
</template>
`,Zs=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from '../../src'

const nodes = [
  { label:'研发中心', value:'研发中心', children:[
    { label:'平台组', value:'平台组' },
    { label:'应用组', value:'应用组' }
  ]},
  { label:'市场中心', value:'市场中心', children:[
    { label:'推广组', value:'推广组' }
  ]}
]
const selected = ref<string[]>(['研发中心'])
<\/script>

<template>
  <SgoTreeSelect v-model="selected" :options="nodes" checkable check-strictly expand-all clearable
    placeholder="独立勾选" aria-label="独立勾选"/>
  <output>已选 {{ selected.join("、") || "无" }}</output>
</template>
`,Qs=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from '../../src'

const nodes = [
  { label:'研发中心', value:'研发中心', children:[
    { label:'平台组', value:'平台组' },
    { label:'应用组', value:'应用组' }
  ]},
  { label:'市场中心', value:'市场中心', children:[
    { label:'推广组', value:'推广组' }
  ]}
]
const selected = ref<string | null>('平台组')
<\/script>

<template>
  <SgoTreeSelect v-model="selected" :options="nodes" leaf-only expand-all clearable
    placeholder="只选小组" aria-label="只选小组"/>
</template>
`,$s=`<script setup lang="ts">
import { SgoTreeSelect } from '../../src'
const regions = [
  {id:0,name:'华东',items:[{id:1,name:'杭州'},{id:2,name:'上海'}]},
  {id:3,name:'华南',items:[{id:4,name:'广州'}]}
]
const fields={value:'id',label:'name',children:'items'}
<\/script>

<template>
  <SgoTreeSelect :options="regions" :field-names="fields" leaf-only aria-label="城市" clearable>
    <template #option="{node}">{{node?.label}}<small v-if="node?.children">（{{node.children.length}}）</small></template>
  </SgoTreeSelect>
</template>
`,ec=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from '../../src'

const nodes = [
  { label:'研发中心', value:'研发中心', children:[
    { label:'平台组', value:'平台组' },
    { label:'应用组', value:'应用组' }
  ]},
  { label:'市场中心', value:'市场中心', children:[
    { label:'推广组', value:'推广组' }
  ]}
]
const selected = ref<string[]>(['平台组','推广组'])
<\/script>

<template>
  <SgoTreeSelect v-model="selected" :options="nodes" multiple :max-tag-count="1" expand-all clearable
    placeholder="选择多个部门" aria-label="选择多个部门"/>
  <output>已选 {{ selected.join("、") || "无" }}</output>
</template>
`,tc=`<script setup lang="ts">
import { SgoTreeSelect } from '../../src'

const options = [
  { label: '研发中心', value: 'dev', children: [
    { label: '平台组', value: 'platform' },
    { label: '应用组', value: 'app' },
  ] },
  { label: '市场中心', value: 'marketing', children: [
    { label: '推广组', value: 'promotion' },
  ] },
]
<\/script>

<template>
  <SgoTreeSelect :options="options" show-search allow-clear placeholder="搜索部门或小组" aria-label="所属团队" />
</template>
`,nc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from '../../src'
const nodes=[{label:'华东',value:1,children:[{label:'上海',value:2},{label:'杭州',value:3},{label:'南京',value:4,disabled:true}]},{label:'华南',value:5,children:[{label:'广州',value:6},{label:'深圳',value:7}]}]
const value=ref([6,7])
<\/script>

<template>
  <SgoTreeSelect aria-label="批量选择城市" :options="nodes" v-model="value" multiple leaf-only show-select-all :collapse-tags="1" clearable/>
</template>
`,rc=`<script setup lang="ts">
import { ref } from 'vue'
import { Search, ChevronsDownUp, ChevronsUpDown } from '@lucide/vue'
import { SgoTreeSelect, SgoInput, SgoButton, SgoTooltip } from '../../src'
const tree = ref<InstanceType<typeof SgoTreeSelect>>()
const nodes=[{label:'华东',value:1,children:[{label:'上海',value:2},{label:'杭州',value:3},{label:'南京',value:4,disabled:true}]},{label:'华南',value:5,children:[{label:'广州',value:6},{label:'深圳',value:7}]}]
const codes:Record<string,string>={2:'sh',3:'hz',4:'nj',6:'gz',7:'sz'}
function filter(q:string,node:{value:string|number;label:string}){
  return node.label.includes(q)||!!codes[node.value]?.includes(q.toLowerCase())
}
<\/script>

<template>
  <SgoTreeSelect ref="tree" aria-label="按名称或拼音选择城市" :options="nodes" :filter-method="filter" clearable>
    <template #search="{query,update}">
      <div class="tree-tools">
        <SgoInput width="100%" clearable aria-label="搜索城市" placeholder="名称或拼音"
          :model-value="query" @update:model-value="update">
          <template #prefix><Search/></template>
        </SgoInput>
        <SgoTooltip title="全部展开" :trigger="['hover','focus']">
          <SgoButton variant="text" aria-label="全部展开" @click="tree?.expandAll()">
            <template #icon><ChevronsUpDown/></template>
          </SgoButton>
        </SgoTooltip>
        <SgoTooltip title="全部收起" :trigger="['hover','focus']">
          <SgoButton variant="text" aria-label="全部收起" @click="tree?.collapseAll()">
            <template #icon><ChevronsDownUp/></template>
          </SgoButton>
        </SgoTooltip>
      </div>
    </template>
  </SgoTreeSelect>
</template>

<style scoped>
.tree-tools {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--sgo-spacing-xs);
}
</style>
`,ic=`<script setup lang="ts">
import { SgoTreeSelect, SgoTree } from '../../src'
const nodes=[{label:'华东',value:1,children:[{label:'上海',value:2},{label:'杭州',value:3},{label:'南京',value:4,disabled:true}]},{label:'华南',value:5,children:[{label:'广州',value:6},{label:'深圳',value:7}]}]
<\/script>

<template>
  <SgoTreeSelect aria-label="选择地区" :options="nodes" :searchable="false" clearable>
    <template #panel="{update,close,value}">
      <SgoTree aria-label="地区目录" :options="nodes" :model-value="value" width="15rem" show-icon expand-all @change="key=>{update(key);close()}"/>
    </template>
  </SgoTreeSelect>
</template>
`,ac=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from '../../src'
const nodes=[{label:'全国',value:0,isLeaf:false}]
const requests=ref(0)
async function load(){
  requests.value++
  await new Promise(resolve=>setTimeout(resolve,500))
  return [{label:'上海',value:1},{label:'杭州',value:2}]
}
<\/script>

<template>
  <SgoTreeSelect aria-label="按需加载城市" :options="nodes" :load="load" leaf-only clearable placeholder="选择城市"/>
  <output>请求次数 {{requests}}</output>
</template>
`,oc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoTreeSelect } from '../../src'

const nodes = [
  { label:'研发中心', value:'研发中心', children:[
    { label:'平台组', value:'平台组' },
    { label:'应用组', value:'应用组' }
  ]},
  { label:'市场中心', value:'市场中心', children:[
    { label:'推广组', value:'推广组' }
  ]}
]
const selected = ref<string | null>(null)
<\/script>

<template>
  <SgoTreeSelect v-model="selected" :options="nodes" expand-all clearable
    placeholder="选择部门或小组" aria-label="选择部门或小组"/>
</template>
`,sc=`<script setup lang="ts">
import { SgoUpload } from '../../src'
<\/script>
<template>
  <SgoUpload multiple :auto-upload="false"><template #tip>文件仅保留在本地</template></SgoUpload>
</template>
`,cc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoUpload, useChunkUpload } from '../../src'

const message = ref('等待选择文件')
const parts = new Map<string, Set<number>>()
const finished = new Set<string>()
const { request } = useChunkUpload({
  chunkSize: 256 * 1024,
  concurrency: 1,
  async check({ fingerprint: key }) {
    if (finished.has(key)) {
      message.value = '内容已存在，秒传完成'
      return { complete: true, response: key }
    }
    const saved = parts.get(key) ?? new Set<number>()
    parts.set(key, saved)
    message.value = '已恢复 ' + saved.size + ' 片'
    return { complete: false, uploaded: [...saved] }
  },
  async send({ signal, fingerprint, count }, index) {
    await new Promise(resolve => setTimeout(resolve, 600))
    signal.throwIfAborted()
    const saved = parts.get(fingerprint)!
    saved.add(index)
    message.value = '已确认 ' + saved.size + ' / ' + count
  },
  async complete({ fingerprint }) {
    finished.add(fingerprint)
    parts.delete(fingerprint)
    message.value = '合并完成'
    return fingerprint
  },
})
<\/script>
<template>
  <SgoUpload :request="request" :concurrency="1" />
  <output aria-live="polite">{{ message }}</output>
</template>
`,lc=`<script setup lang="ts">
import { SgoUpload } from '../../src'
<\/script>
<template>
  <SgoUpload directory method="PUT" :auto-upload="false" :limit="20">
    <template #tip>最多选取 20 个文件，仅在本地预览。</template>
  </SgoUpload>
</template>
`,uc=`<script setup lang="ts">
import { SgoUpload } from '../../src'
<\/script>
<template>
  <SgoUpload
    drag
    multiple
    list-type="picture"
    accept="image/jpeg,image/png"
    :max-size="2 * 1024 * 1024"
    :limit="3"
  >
    <template #tip>最多 3 张 JPG 或 PNG，每张不超过 2 MB</template>
  </SgoUpload>
</template>
`,dc=`<script setup lang="ts">
import { SgoUpload, type UploadFile } from '../../src'
import { ref } from 'vue'
const files = ref<UploadFile[]>([{ id: '1', name: '群山.jpg', url: './landscape-1.jpg', status: 'success' }])
<\/script>
<template><SgoUpload v-model="files" list-type="picture" disabled /></template>
`,fc=`<script setup lang="ts">
import { SgoUpload, SgoButton, type UploadRequest, type UploadFile } from '../../src'
import { ref } from 'vue'
const upload = ref<InstanceType<typeof SgoUpload>>()
const files = ref<UploadFile[]>([])
async function request({ file, signal, progress }: UploadRequest) {
  for (let step = 1; step <= 20; step++) {
    await new Promise((resolve) => setTimeout(resolve, 100))
    signal.throwIfAborted()
    progress(step * 5)
  }
  return file.name
}
<\/script>
<template>
  <SgoUpload v-model="files" ref="upload" :auto-upload="false" multiple :request="request">
    <template #actions>
      <SgoButton
        color="primary" variant="solid"
        :disabled="!files.some((f) => f.status === 'ready')"
        @click="upload?.submit()"
      >
        开始上传
      </SgoButton>
      <SgoButton :disabled="!files.length" @click="upload?.clear()">清空</SgoButton>
    </template>
  </SgoUpload>
</template>
`,pc=`<script setup lang="ts">
import { SgoUpload, type UploadRequest } from '../../src'
const tried = new WeakSet<File>()
async function request({ file, signal, progress }: UploadRequest) {
  for (let step = 1; step <= 20; step++) {
    await new Promise((resolve) => setTimeout(resolve, 100))
    signal.throwIfAborted()
    progress(step * 5)
  }
  if (!tried.has(file)) {
    tried.add(file)
    throw new Error('模拟首次失败')
  }
  return file.name
}
<\/script>
<template>
  <SgoUpload :request="request"><template #trigger>选择附件</template></SgoUpload>
</template>
`,mc=`<script setup lang="ts">
import { formatNumber } from '../../src'
<\/script>
<template>
  <div class="row">
    <span>访问量 {{ formatNumber(1234567) }}</span>
    <span>转化率 {{ formatNumber(0.123, { style: 'percent', maximumFractionDigits: 1 }) }}</span>
    <span>金额 {{ formatNumber(1368, { style: 'currency', currency: 'CNY' }) }}</span>
  </div>
</template>
`,hc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, copyText } from '../../src'
const status = ref('')
const id = 'SGO-1024'
async function copy() {
  status.value = (await copyText(id)) ? '已复制' : '请手动复制编号'
}
<\/script>
<template>
  <div class="row">
    <code>{{ id }}</code>
    <SgoButton @click="copy">复制编号</SgoButton>
    <span role="status">{{ status }}</span>
  </div>
</template>
`,gc=`<script setup lang="ts">
import {
  getByteSize,
  convertFileSize,
  formatFileSize,
  getFileExtension,
  downloadBlob,
  SgoButton,
} from '../../src'
const data = new Blob(['项目,进度\\n设计,80%'], { type: 'text/csv' })
const name = 'report.csv'
<\/script>
<template>
  <div class="row">
    <span>{{ name }} · {{ getFileExtension(name) }} · {{ getByteSize(data) }} B</span>
    <span>
      {{ formatFileSize(1048576, { unit: 'MB', precision: 3 }) }} = {{ convertFileSize(1048576, 'KiB') }} KiB
    </span>
    <SgoButton @click="downloadBlob(data, name)">下载 CSV</SgoButton>
  </div>
</template>
`,_c=`<script setup lang="ts">
import { formatRelativeTime, formatDate, formatDuration, formatFileSize } from '../../src'
<\/script>
<template>
  <div class="row">
    <span>
      录制日期 {{ formatDate(Date.UTC(2026, 11, 14), { dateStyle: 'medium', timeZone: 'Asia/Shanghai' }) }}
    </span>
    <span>{{ formatRelativeTime(0, 120000) }}</span>
    <span>总时长 {{ formatDuration(92107000) }}</span>
    <span>文件大小 {{ formatFileSize(1572864) }}</span>
  </div>
</template>
`,vc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoVirtualScroll, SgoInput, SgoButton } from '../../src'
import { computed, nextTick, watch } from 'vue'
const list = ref<InstanceType<typeof SgoVirtualScroll>>()
const query = ref('')
const rows = Array.from({ length: 2000 }, (_, i) => '工单 ' + (i + 1))
const results = computed(() => rows.filter(row => row.includes(query.value.trim())))
watch(query, async () => {
  await nextTick()
  list.value?.scrollTo(0)
})
<\/script>

<template>
  <SgoInput v-model="query" clearable placeholder="输入编号，如 123" aria-label="筛选工单" />
  <output>匹配 {{ results.length }} 条</output>
  <SgoVirtualScroll ref="list" class="frame" :items="results" :item-key="item => String(item)"
    :item-height="40" :height="202" aria-label="筛选后的工单">
    <template #default="{ item }"><div class="row">{{ item }}</div></template>
    <template #empty>
      <div class="note">没有匹配的工单 <SgoButton @click="query = ''">清空筛选</SgoButton></div>
    </template>
  </SgoVirtualScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.note{display:flex;align-items:center;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:.75rem;color:var(--sgo-color-text-secondary);text-align:center}
.note{box-sizing:border-box;height:100%}
</style>
`,yc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoVirtualScroll, SgoButton } from '../../src'
const list = ref<InstanceType<typeof SgoVirtualScroll>>()
const items = Array.from({ length: 500 }, (_, i) => '素材 ' + (i + 1))
const width = (_: unknown, i: number) => i % 2 ? 120 : 176
<\/script>

<template>
  <SgoButton @click="list?.scrollTo(0)">返回首张</SgoButton>
  <SgoButton @click="list?.scrollToIndex(49, 'center')">查看第 50 张</SgoButton>
  <SgoVirtualScroll ref="list" class="frame" horizontal :items="items" :height="116" :item-height="width" aria-label="素材列表">
    <template #default="{ item, index }">
      <div class="card" :class="{ target:index === 49 }">{{ item }}<small>宽 {{ width(item, index) }}px</small></div>
    </template>
  </SgoVirtualScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.card{display:grid;place-content:center;gap:.25rem;height:76px;margin:10px 4px;text-align:center;background:var(--sgo-color-bg-page);border-radius:var(--sgo-border-radius)}
.target{background:var(--sgo-color-primary-bg);box-shadow:inset 0 0 0 1px var(--sgo-color-primary)}
small{color:var(--sgo-color-text-secondary)}
</style>
`,bc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoVirtualScroll, SgoButton } from '../../src'
const list = ref<InstanceType<typeof SgoVirtualScroll>>()
const tasks = Array.from({ length: 1000 }, (_, i) => '任务 ' + (i + 1))
<\/script>

<template>
  <SgoButton @click="list?.scrollToIndex(499, 'start')">置顶</SgoButton>
  <SgoButton @click="list?.scrollToIndex(499, 'center')">居中</SgoButton>
  <SgoButton @click="list?.scrollToIndex(499, 'end')">置底</SgoButton>
  <SgoButton @click="list?.scrollTo(0)">返回开头</SgoButton>
  <SgoVirtualScroll ref="list" class="frame" aria-label="任务列表" :items="tasks" :item-height="40" :height="202">
    <template #default="{ item, index }">
      <div class="row" :class="{ target:index === 499 }">{{ item }}<strong v-if="index === 499">定位目标</strong></div>
    </template>
  </SgoVirtualScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.target{background:var(--sgo-color-primary-bg);box-shadow:inset 3px 0 var(--sgo-color-primary)}
</style>
`,xc=`<script setup lang="ts">
import { SgoVirtualScroll } from '../../src'
const events = Array.from({ length: 300 }, (_, i) => i % 3 === 0 ? '版本发布' : '自动检查通过')
const size = (item: unknown) => item === '版本发布' ? 72 : 40
<\/script>

<template>
  <SgoVirtualScroll class="frame" :items="events" :item-height="size" :height="234" aria-label="发布日志">
    <template #default="{ item, index }">
      <div class="row">
        <span class="num">{{ index + 1 }}</span>
        <div>{{ item }}<small v-if="item === '版本发布'">已更新版本 v2.0.{{ index / 3 }}</small></div>
        <span class="chip">{{ size(item) }}px</span>
      </div>
    </template>
  </SgoVirtualScroll>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.chip{border-radius:var(--sgo-border-radius);background:var(--sgo-color-primary-bg);padding:.25rem .55rem;font-size:.8125rem}
.num{color:var(--sgo-color-text-secondary);min-width:2.75rem}
.row{height:100%}
small{display:block;color:var(--sgo-color-text-secondary);margin-top:.25rem}
.chip{margin-inline-start:auto}
</style>
`,Sc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoVirtualScroll, SgoButton } from '../../src'

const rows = ref<number[]>([])
const loading = ref(false)
const version = ref(0)
async function fetchOrders() {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 1500))
  rows.value = Array.from({length: 1000}, (_, i) => i + 1)
  version.value++
  loading.value = false
}
<\/script>

<template>
  <SgoButton :disabled="loading" @click="fetchOrders">{{ rows.length ? '刷新记录' : '加载记录' }}</SgoButton>
  <output v-if="version">数据版本 {{ version }}</output>
  <SgoVirtualScroll class="orders" aria-label="异步记录列表" :loading="loading"
    :items="rows" :height="202" :item-height="40">
    <template #empty><div class="placeholder">点击「加载记录」获取数据</div></template>
    <template #default="{ item }"><div class="order">记录 {{ item }}</div></template>
  </SgoVirtualScroll>
</template>

<style scoped>
.orders{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);font-size:.875rem}
.placeholder{display:grid;place-items:center;height:100%;color:var(--sgo-color-text-secondary)}
.order{display:flex;align-items:center;height:100%;box-sizing:border-box;border-bottom:1px solid var(--sgo-color-border);padding-inline:.875rem}
</style>
`,Cc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoVirtualScroll, SgoSegmented } from '../../src'
const items = Array.from({ length: 10000 }, (_, i) => '记录 ' + String(i + 1).padStart(5, '0'))
const buffer = ref(4)
const visible = ref('')
const mounted = ref(0)
function onVisible(start: number, end: number) {
  visible.value = (start + 1) + ' – ' + end
}
function onRange(start: number, end: number) {
  mounted.value = end - start
}
<\/script>

<template>
  <div class="bar">
    <strong>共 10,000 条</strong>
    <span>可见 {{ visible }}</span>
    <output class="chip">挂载 {{ mounted }} 行</output>
  </div>
  <SgoVirtualScroll class="frame" :items="items" :item-height="40" :height="242"
    aria-label="记录列表" :overscan="buffer" @visible-change="onVisible" @range-change="onRange">
    <template #default="{ item, index }">
      <div class="row"><span class="num">{{ index + 1 }}</span>{{ item }}</div>
    </template>
  </SgoVirtualScroll>
  <div class="bar">
    <span>每侧缓冲行数</span>
    <SgoSegmented v-model="buffer" :options="[0, 4, 12]" aria-label="每侧缓冲行数" />
  </div>
</template>

<style scoped>
.frame{box-sizing:border-box;border:1px solid var(--sgo-color-border);border-radius:var(--sgo-border-radius);background:var(--sgo-color-bg-container);overscroll-behavior:contain;font-size:.875rem;font-variant-numeric:tabular-nums}
.row{box-sizing:border-box;display:flex;gap:.625rem;align-items:center;min-height:40px;padding-inline:.875rem;border-bottom:1px solid color-mix(in srgb,var(--sgo-color-border) 60%,transparent)}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;width:100%;gap:.625rem;font-size:.875rem;font-variant-numeric:tabular-nums}
.chip{border-radius:var(--sgo-border-radius);background:var(--sgo-color-primary-bg);padding:.25rem .55rem;font-size:.8125rem}
.num{color:var(--sgo-color-text-secondary);min-width:2.75rem}
</style>
`,wc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoWatermark, SgoSlider } from '../../src'
const angle = ref(-25)
<\/script>

<template>
  <div class="stack">
    <SgoSlider v-model="angle" aria-label="旋转角度" :min="-60" :max="60" />
    <SgoWatermark
      content="审核中"
      color="var(--sgo-color-primary)"
      :opacity="0.35"
      :rotate="angle"
      :offset="[12, 16]"
    >
      <div class="sheet">当前角度 {{ angle }}°</div>
    </SgoWatermark>
  </div>
</template>

<style scoped>
.sheet {
  padding: 1rem;
  min-height: 12rem;
  box-sizing: border-box;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  line-height: 1.8;
}
.stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  gap: 0.85rem;
}
</style>
`,Tc=`<script setup lang="ts">
import { SgoWatermark } from '../../src'
<\/script>

<template>
  <SgoWatermark content="内部资料">
    <div class="sheet">季度规划 · 讨论稿</div>
  </SgoWatermark>
</template>

<style scoped>
.sheet {
  padding: 1rem;
  min-height: 12rem;
  box-sizing: border-box;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  line-height: 1.8;
}
</style>
`,Ec=`<script setup lang="ts">
import { SgoWatermark } from '../../src'
const image =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 32"><text x="4" y="23" font-size="20" fill="#8292ab">SGO UI</text></svg>',
  )
<\/script>

<template>
  <SgoWatermark :image="image" width="5rem" height="2rem" :opacity="0.25">
    <div class="sheet">品牌素材预览</div>
  </SgoWatermark>
</template>

<style scoped>
.sheet {
  padding: 1rem;
  min-height: 12rem;
  box-sizing: border-box;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  line-height: 1.8;
}
</style>
`,Dc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoWatermark, SgoButton } from '../../src'
const owner = ref('设计组')
<\/script>

<template>
  <SgoWatermark :content="[owner, '2026 · 内部预览']" :gap="[24, 20]" :rotate="-15">
    <div class="sheet">
      <SgoButton @click="owner = owner === '设计组' ? '研发组' : '设计组'">切换团队</SgoButton>
    </div>
  </SgoWatermark>
</template>

<style scoped>
.sheet {
  padding: 1rem;
  min-height: 12rem;
  box-sizing: border-box;
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  background: var(--sgo-color-bg-container);
  line-height: 1.8;
}
</style>
`,Oc=`<template>
  <SgoSegmented v-model="period" :options="['今日', '本周', '本月', '全年']" aria-label="统计周期" />
  <output aria-live="polite"
    ><span :key="period">{{ range }}</span></output
  >
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import { SgoSegmented } from '../../src'
import { periodRange } from './periodRange'
const period = ref('本周')
const range = computed(() => periodRange(period.value))
<\/script>
`,kc=`<script setup lang="ts">
import { ref } from 'vue'
import { SgoButton, SgoSwitch } from '../../src'

const busy = ref(false)
const fail = ref(false)
const message = ref('文件包含两场项目的审核数据')

async function exportCsv() {
  if (busy.value) return
  busy.value = true
  message.value = '正在准备文件…'
  try {
    // 用延时模拟导出接口，实际项目在这里请求文件。
    await new Promise((resolve) => setTimeout(resolve, 900))
    if (fail.value) throw Error()
    const csv = '\\uFEFF记录,数量\\r\\n界面设计,1280\\r\\n文档整理,1517'
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'records.csv'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 30000)
    message.value = '已请求下载 records.csv'
  } catch {
    message.value = '导出失败，请关闭模拟失败后重试'
  } finally {
    busy.value = false
  }
}
<\/script>
<template>
  <SgoButton type="primary" :loading="busy" @click="exportCsv">导出数据</SgoButton>
  <SgoSwitch v-model="fail" :disabled="busy">模拟失败</SgoSwitch>
  <output>{{ message }}</output>
</template>
`,Ac=`<script setup lang="ts">
import ApiTables from './ApiTables.vue'
import { sections } from './ButtonApi'
import DemoBlock from './DemoBlock.vue'
<\/script>
<template><div class="button-examples">
  <div class="examples">
    <h2>代码演示</h2>
    <DemoBlock file="button/Basic" title="基础用法"
      description="同一组操作只突出一个主按钮。次要操作使用默认描边。" />
    <DemoBlock file="button/Presets" title="按钮类型 · type"
      usage="type=&quot;primary&quot;" description="type 是一组颜色和外观的简写。例如 primary 等价于 color=&quot;primary&quot; variant=&quot;solid&quot;。dashed 用于添加条目，link 用于行内操作。原生按钮类型由 html-type 控制。" />
    <DemoBlock file="button/Navigate" title="导航 · href 和 target" description="有地址时渲染链接。第二项在新窗口打开，禁用时移除地址。正文导航请使用 Link。" />
    <DemoBlock file="button/Danger" title="危险操作 · danger"
      usage="danger" description="danger 将 type 对应的按钮改为危险色。最后一个按钮同时指定了 color 和 variant，因此采用蓝色描边。" />
    <h2>尺寸与内容</h2>
    <DemoBlock file="button/Sizes" title="按钮尺寸 · size"
      usage="size=&quot;large&quot;" description="切换尺寸，同时比较图文、纯文字和圆形图标按钮。只影响此处预览。" />
    <DemoBlock file="button/Shape" title="按钮形状 · shape"
      usage="shape=&quot;round&quot;" description="默认形状和 round 可带文字，circle 用于纯图标。" />
    <DemoBlock file="button/Block" title="占满容器 · block"
      usage="block" description="第一个按钮通过 style 固定为 160px。开启 block 后，第二个按钮占满父容器。" />
    <DemoBlock file="button/Icon" title="前置图标 · icon"
      usage=":icon=&quot;Download&quot;" description="纯图标通过 aria-label 提供可访问名称。示例使用可选依赖 @lucide/vue。" />
    <DemoBlock file="button/Slots" title="图标位置 · icon-placement"
      usage="icon-placement=&quot;end&quot;" description="图标默认位于文字前。将 icon-placement 设为 end，图标就会显示在文字后。" />
    <DemoBlock file="button/IconMotion" title="图标动效" description="悬停关闭按钮或用 Tab 聚焦，图标上的 sgo-hover-pop 会让它上移 0.125rem 并放大到 108%，随后回到原位。全程 420ms，停留时不重复播放。sgo-hover-nudge 默认向右移动 4px（下一步），设置 --sgo-hover-distance 为 -3px 可向左移动 3px（上一步）。sgo-hover-lift 默认上移 3px（上传），sgo-hover-zoom 将搜索图标放大 15%，文字保持原大小。开启减少动态效果后图标保持静止。" />
    <DemoBlock file="button/Space" title="双汉字间距 · auto-insert-space" description="第一项默认增加字距，第二项局部关闭，第三项通过提供器关闭。带图标、text 和 link 保持原间距。" />
    <h2>交互与反馈</h2>
    <DemoBlock file="button/Disabled" title="禁用状态 · disabled"
      usage="disabled" description="相同外观下比较可用和禁用状态。按 Tab 会跳过禁用按钮。" />
    <DemoBlock file="button/Loading" title="加载状态 · loading"
      usage=":loading=&quot;busy&quot;" description="切换加载状态，观察图标替换和按钮宽度。等待期间按钮不可点击。" />
    <DemoBlock file="button/Wait" title="加载延迟 · loading.delay"
      usage=":loading=&quot;{ delay: 300 }&quot;" description="点击任一按钮会立即锁定两个操作。100ms 内完成时不显示图标，较慢的操作在 300ms 后显示图标。" />
    <DemoBlock file="button/LoadingIcon" title="自定义加载图标 · loadingIcon"
      usage=":loading=&quot;{ indicator: 'orbit' }&quot;" description="比较默认圆环和四点旋转。最后一个按钮通过 loadingIcon 插槽显示静态沙漏。" />
    <DemoBlock file="button/Focus" title="键盘焦点"
      usage="focus() · blur()" description="点击「聚焦下载按钮」，再按 Esc 移除焦点。通过 element 读取当前按钮的文字。" />
    <DemoBlock file="button/NativeType" title="原生按钮类型 · html-type"
      usage="html-type=&quot;button&quot;" description="点击查看原生节点的 type。默认值为 button，这里仅演示类型映射。" />
    <h2>配色与覆盖规则</h2>
    <DemoBlock file="button/Variants" title="按钮外观 · variant"
      usage="variant=&quot;outlined&quot;" description="实心突出主操作，描边保留边界，填充使用浅底。文字按钮悬浮显示底色，链接按钮只改变文字颜色。" />
    <DemoBlock file="button/Ghost" title="幽灵按钮 · ghost"
      usage="ghost" description="用于深色或图片背景。背景透明，默认白色，指定 color 后文字、图标和描边跟随该色。text 和 link 忽略 ghost。" />
    <DemoBlock file="button/Priority" title="预设与显式属性的优先级"
      description="四行都设置了 type=&quot;primary&quot;。只补颜色或只补外观，仍显示主色实心。两者同时指定时，整组预设被替换，最后一行显示危险色描边。属性书写顺序不影响结果。" />
    <DemoBlock file="button/Fallback" title="省略类型时如何取值"
      description="单传 color 不生效。单传 solid 默认使用主色，其他外观默认使用中性色。组内第一项沿用分组配色，第二项用 type 选择预设，第三项用完整组合覆盖分组。" />
    <DemoBlock file="button/Color" title="颜色与外观 · color"
      usage="color=&quot;green&quot;" description="横向比较六种颜色，纵向比较六种外观。悬浮查看反馈。" />
    <DemoBlock file="button/Custom" title="预设色板"
      usage="color=&quot;purple&quot;" description="选择预设色并同时指定 variant。要为整个区域定制品牌色，请使用 ConfigProvider 的 primary。" />
    <h2>组合使用</h2>
    <DemoBlock file="button/Type" title="组合示例"
      usage="@click" description="工具栏中的 text 按钮控制文字对齐，正文中的 link 按钮恢复左对齐。" />
  </div>
<article class="api-reference"><h2>API</h2><h3 class="scroll-heading">SgoButton 属性</h3><div class="api-scroll"><table><thead><tr><th>属性</th><th>类型 / 可选值</th><th>默认值</th><th>说明</th></tr></thead><tbody>
<tr><td><a href="#/button/Presets">type</a></td><td>default | primary | dashed | text | link</td><td>未设置</td><td>预设颜色和外观。本按钮同时指定 color 和 variant 才覆盖预设。未传 type 时，单独的 color 不生效。</td></tr>
<tr><td><a href="#/button/Color">color</a></td><td>default | primary | danger | blue | purple | cyan | green | magenta | pink | red | orange | yellow | volcano | geekblue | lime | gold</td><td>default</td><td>与 variant 成对设置预设色</td></tr>
<tr><td><a href="#/button/Variants">variant</a></td><td>solid | outlined | dashed | filled | text | link</td><td>outlined</td><td>实心、描边、虚线、填充、文字、链接式操作</td></tr>
<tr><td><a href="#/button/Danger">danger</a></td><td>boolean</td><td>false</td><td>危险操作，显式颜色和外观组合优先</td></tr>
<tr><td><a href="#/button/Ghost">ghost</a></td><td>boolean</td><td>false</td><td>透明背景与反色描边，适用于 solid、outlined、dashed、filled</td></tr>
<tr><td><a href="#/button/Sizes">size</a></td><td>small | medium | large</td><td>继承提供器，最终 medium</td><td>控制高度、字号、内边距及图标</td></tr>
<tr><td><a href="#/button/Shape">shape</a></td><td>default | round | circle</td><td>default</td><td>纯图标请提供 aria-label</td></tr>




<tr><td><a href="#/button/Icon">icon</a></td><td>Component</td><td>无</td><td>图标组件，默认在行首</td></tr>


<tr><td><a href="#/button/Block">block</a></td><td>boolean</td><td>false</td><td>占满父容器宽度</td></tr>
<tr><td><a href="#/button/Disabled">disabled</a></td><td>boolean</td><td>继承提供器，最终 false</td><td>弱化并禁止操作；局部 false 可覆盖</td></tr>
<tr><td><a href="#/button/Loading">loading</a></td><td>SgoButtonLoading</td><td>false</td><td>保留文字，支持 { indicator, delay }，delay 单位毫秒并阻止点击；图标出现后透明度为 0.65</td></tr>
<tr><td><a href="#/button/NativeType">html-type</a></td><td>button | submit | reset</td><td>button</td><td>对应原生 type，默认 html-type="button"</td></tr>
<tr><td><a href="#/button/Slots">icon-placement</a></td><td>start | end</td><td>start</td><td>图标和加载图标的位置</td></tr>
<tr><td><a href="#/button/Navigate">href</a></td><td>string</td><td>无</td><td>设置后渲染原生链接</td></tr>
<tr><td><a href="#/button/Navigate">target</a></td><td>string</td><td>无</td><td>链接打开位置</td></tr>
<tr><td><a href="#/button/Space">auto-insert-space</a></td><td>boolean</td><td>继承提供器，默认 true</td><td>仅为两个汉字增加视觉间距</td></tr>
</tbody></table></div><ApiTables :sections="sections" /></article></div></template>
<style scoped>
.button-examples { container-type:inline-size }
.api-reference h2 { margin:1rem 0 .25rem; font-size:1.24rem; line-height:1.5 }
a { color:var(--sgo-color-primary-text); text-underline-offset:.22em }
.api-scroll { overflow:auto }
.api-reference table { width:100%; border-collapse:collapse; font-size:.875rem }
.api-reference th,.api-reference td { padding:.75rem; text-align:left; border-bottom:1px solid var(--sgo-color-border-secondary); vertical-align:top }
.api-reference th { color:var(--sgo-color-text-secondary) }
.examples > article { margin: 0 }
.examples-title { font-size:1.25rem; font-weight:600; margin:.5rem 0 1rem }
.examples :deep(.demo-card > .preview) { background:transparent }
.examples { --inset:clamp(1rem, 3.5cqi, 2rem) }
.examples :deep(.demo-card > .preview) { justify-content:flex-start; min-height:6.75rem; padding:1.75rem var(--inset); border:0 }
.examples :deep(.demo-card > h3) { margin:0 0 .4rem;  font-size:.9375rem; font-weight:500 }
.examples :deep(.demo-card > h3 code) { font-size:.78rem; color:var(--sgo-color-text-secondary) }
.examples :deep(.demo-card > p) { margin:0 var(--inset) 1.1rem }
.examples :deep(.demo-card > .tools) { border-top-style:solid; padding:.3rem var(--inset) }
.examples :deep(.demo-card) { background:var(--sgo-color-bg-container) }
.examples {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
}
.api-reference td:first-child { font-family: monospace }
.api-reference table { min-width: 38rem }
@container (max-width: 24rem) {
  .examples :deep(#Variants > .preview) { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); justify-items:start; gap:.5rem }
}
</style>
`,jc=`<script setup lang="ts">
import ApiTables from './ApiTables.vue'
import { sections } from './InputApi'
import DemoBlock from './DemoBlock.vue'
<\/script>
<template><div class="input-examples">
<DemoBlock file="input/Basic" title="基础用法" description="输入内容后，模型值实时更新。" />
<DemoBlock file="input/Digits" title="纯数字字符串" description="type 为 number 时只保留 0 至 9，保留前导零。需要负数、小数或步进时使用 InputNumber。" />
<DemoBlock file="input/Sizes" title="三档尺寸" description="用按钮组切换小号、中号和大号，仅影响当前示例。" />
<DemoBlock file="input/States" title="只读与禁用" description="只读内容可复制，禁用控件不参与提交。" />
<DemoBlock file="input/Clear" title="清空按钮" description="默认在悬停或聚焦时显示。触摸设备上默认常显。" />
<DemoBlock file="input/Password" title="密码" description="使用密码按钮切换可见性。" />
<DemoBlock file="input/Count" title="字数统计" description="默认按 UTF-16 单元统计。第二项在框外显示。" />
<DemoBlock file="input/Appearance" title="四种外观" description="相同尺寸下对比描边、填充、无边框和下划线。variant 默认使用 outlined。" />
<DemoBlock file="input/Slots" title="输入装饰" description="prepend 和 append 放在框外，prefix 和 suffix 放在框内。" />
<DemoBlock file="input/Notes" title="文本域" description="固定行数时可以拖拽调整高度。" />
<DemoBlock file="input/Autosize" title="自动高度" description="最少两行，超过四行后滚动。" />
<DemoBlock file="input/Trim" title="去除首尾空格" description="· 表示空格。保留词间空格，失焦时同步显示。" />
<DemoBlock file="input/Format" title="格式化与解析" description="只保留数字并显示分组，模型保留开头的零。" />
<DemoBlock file="input/Email" title="邮箱校验" description="提交表单时检查必填和邮箱格式。" />
<DemoBlock file="input/Otp" title="移动键盘与验证码" description="inputmode 提示键盘类型，pattern 检查六位数字。" />
<DemoBlock file="input/Check" title="校验状态" description="输入至少三个字符，观察状态和说明变化。" />
<DemoBlock file="input/Customize" title="自定义计数与图标" description="软限制允许超出上限，计数按 Unicode 码点计算。" />
<DemoBlock file="input/Focus" title="实例方法" description="通过模板引用操作当前输入框。" />

<article><h2>API</h2><div class="input-examples__table"><table><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td>modelValue / v-model</td><td>string | number | null</td><td>&#x27;&#x27;</td><td>文本模型；不自动转为数字</td></tr><tr><td>size</td><td>small / medium / large</td><td>继承全局</td><td>三档尺寸</td></tr><tr><td>disabled</td><td>boolean</td><td>继承全局，最终 false</td><td>禁用输入及操作</td></tr><tr><td>readonly</td><td>boolean</td><td>false</td><td>可选择复制，不可编辑或清空</td></tr><tr><td>type</td><td>text / number / password / search / email / url / tel / textarea</td><td>text</td><td>number 只保留数字并输出字符串。需要数值模型时使用 InputNumber</td></tr><tr><td>allowClear / clearable</td><td>boolean</td><td>false</td><td>有值且可编辑时显示清空按钮</td></tr><tr><td>showPassword</td><td>boolean</td><td>false</td><td>仅 password 时显示可见性开关</td></tr><tr><td>prefix / suffix</td><td>string</td><td>无</td><td>前后缀，同名插槽优先</td></tr><tr><td>showCount / showWordLimit</td><td>boolean</td><td>false</td><td>配合 maxlength 显示当前长度 / 最大长度，未设 maxlength 时只显示当前长度</td></tr><tr><td>wordLimitPosition</td><td>inside / outside</td><td>inside</td><td>计数显示在框内右侧或框外下方右侧</td></tr><tr><td><a href="https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Attributes/required" target="_blank" rel="noopener">required</a></td><td>boolean</td><td>false</td><td>原生必填校验，提交时触发 invalid</td></tr><tr><td>error</td><td>string</td><td>无</td><td>在框下显示错误并关联输入控件</td></tr><tr><td>maxlength</td><td>number</td><td>不限制</td><td>number 在过滤后限制长度，其他类型使用原生限制</td></tr><tr><td>rows</td><td>number</td><td>3</td><td>文本域初始行数</td></tr><tr><td>autosize</td><td>boolean | { minRows?, maxRows? }</td><td>false</td><td>按内容自适应高度；默认最小一行，无最大行数</td></tr><tr><td>resize</td><td>none / vertical / horizontal / both</td><td>vertical</td><td>手动缩放方向；autosize 时固定 none，横向受容器宽度限制</td></tr><tr><td>formatter</td><td>(value: string) =&gt; string</td><td>不处理</td><td>模型值转换为显示文本</td></tr><tr><td>parser</td><td>(value: string) =&gt; string</td><td>不处理</td><td>用户输入解析为模型，可独立使用</td></tr><tr><td>width</td><td>number | string</td><td>16rem</td><td>数字及数字字符串为 px，CSS 长度 100% 为整行</td></tr><tr><td>radius</td><td>number | string</td><td>继承主题</td><td>数字和数字字符串按 px 处理，支持 rem 和百分比。局部圆角覆盖</td></tr><tr><td>variant</td><td>outlined / filled / borderless / underlined</td><td>outlined</td><td>外观</td></tr><tr><td>allowExceed</td><td>boolean</td><td>false</td><td>允许超限并标红</td></tr><tr><td>countCharacters</td><td>(text: string) =&gt; number</td><td>UTF-16 长度</td><td>自定义展示计数，原生限制仍按 UTF-16</td></tr><tr><td>status</td><td>default / success / warning / error</td><td>default</td><td>校验状态</td></tr><tr><td>clearTrigger</td><td>hover / focus / always</td><td>hover</td><td>悬停或聚焦、仅聚焦、始终显示</td></tr><tr><td>clearLabel</td><td>string</td><td>清空</td><td>可由调用方传入翻译</td></tr></tbody></table></div><p>其他原生属性见 MDN 的 <a href="https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/input">input</a> 和 <a href="https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/textarea">textarea</a>。</p><ApiTables :sections="sections" /></article></div></template>
<style scoped>
.input-examples__preview{display:flex;align-items:start;flex-wrap:wrap;gap:1rem}.input-examples__preview label{display:grid;gap:.5rem;font-size:.875rem}details{margin-top:1rem}summary{cursor:pointer;color:var(--sgo-color-text-secondary);font-size:.875rem}pre,.input-examples__table{overflow:auto}table{width:100%;border-collapse:collapse;font-size:.875rem}th,td{padding:.75rem;text-align:left;border-bottom:1px solid var(--sgo-color-border);vertical-align:top}p{line-height:1.7}select{font:inherit}</style>
`,Mc=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
import {catalog} from './catalog'
import {computed} from 'vue'
const props=defineProps<{id:string}>()
const treeApi: [string,string[],string[][]][]=[
 ['属性',['名称','类型','说明'],[
 
 ['options','BranchSource[]','value 全树唯一，label 显示名称，children 为子树'],
 ['v-model','TreeKey | TreeKey[] | null','当前选择，与勾选独立'],
 ['multiple','boolean','可选择多个节点，默认关闭'],
 ['actions-trigger','always | hover','默认常显。hover 在悬浮或键盘聚焦时显示，触屏保持可见。'],
 ['field-names','TreeFields','映射 label、value、children、disabled、isLeaf'],
 ['draggable / v-model:options','boolean / BranchSource[]','拖到目标之前或之后，搜索和懒加载时禁用'],
 ['virtual / item-height','boolean / number','虚拟渲染，默认行高 36px'],
 ['defaultSelectedKeys / defaultCheckedKeys','TreeKey[]','未绑定时的初始选择和勾选，单选读取第一项'],
 ['selectable','boolean','关闭后仍可展开和勾选'],
 ['defaultExpandedKeys / defaultExpandAll','TreeKey[] / boolean','初次渲染展开指定分支或全部分支。'],
 ['defaultExpandParent / autoExpandParent','boolean','初始补齐祖先默认开启，动态补齐默认关闭。'],
 ['v-model:expanded-keys / expand-all','TreeKey[] / boolean','控制展开或初始化全部展开'],
 ['checkable / v-model:checked-keys','boolean / TreeKey[]','勾选状态，默认父子联动'],
 ['check-strictly / accordion','boolean','独立勾选、同级手风琴'],
 ['query / filter-method','string / (query,node) => boolean','过滤已加载节点并保留路径'],
 ['load','BranchLoader','isLeaf 为 false 且无 children 时加载'],
 ['show-line / show-icon','boolean','缩进线、目录图标'],
 ['width / height / indent','number | string','默认 20rem、自动、18px'],
 ['disabled / size','boolean / SgoSize','继承全局配置']]],
 ['事件',['名称','参数'],[['drop','源节点、目标节点'],['change','当前选择'],['check','全选键、半选键、当前节点'],['expand','节点、展开状态'],['load-error','节点、错误']]],
 ['插槽',['名称','参数'],[['default','node、raw、level、expanded、selected'],['icon','node、raw、expanded'],['actions','node、raw、level、expanded、selected、disabled'],['empty','空内容']]],
 ['实例',['方法','作用'],[['expandAll / collapseAll','展开或收起已知分支'],['getCheckedKeys / getHalfCheckedKeys','读取勾选与半选键'],['focusNode(key)','聚焦可见节点']]]
]
const page=computed(()=>catalog.find(p=>p.id===props.id))
<\/script>
<template>
<template v-if="id==='tree'">
<DemoBlock v-if="page" :file="page.file" :title="page.title" :description="page.description" />
<DemoBlock file="tree/Tree" title="多选节点" description="点击名称选中，再次点击取消。父子节点独立选择，需要联动时使用下方的权限勾选。" />
<DemoBlock file="tree/Search" title="查找组织" description="搜索保留上级路径，清空后恢复展开状态。" />
<DemoBlock file="tree/Permissions" title="权限勾选" description="勾选父级会更新可用子项。禁用项保持原值。" />
<DemoBlock file="tree/Strict" title="独立勾选" description="父子节点分别授权，勾选不改变当前选中项。" />
<DemoBlock file="tree/Expand" title="受控展开" description="手风琴模式下，同级只保留一个展开分支。" />
<DemoBlock file="tree/Lazy" title="异步加载" description="首次加载模拟失败，点击重试图标重新请求。" />
<DemoBlock file="tree/Custom" title="节点操作" description="悬浮节点或用方向键聚焦后，按 Tab 进入操作区。通过 actions 插槽自定义收藏和重命名，操作不会改变节点选择。触屏设备直接显示操作。" />
<DemoBlock file="tree/SortTree" title="映射字段与拖拽排序" description="拖动「开发」到「验收」下半行，看到下方指示线后松开。也可聚焦节点后按 Alt + ↑ / ↓ 在同级排序。v-model:options 保留接口字段 id、name 和 items。" />
<DemoBlock file="tree/VirtualTree" title="大型目录" description="固定行高为 36px，滚动时只渲染视口附近节点。" />
<h2>API</h2><ApiTables :sections="treeApi"/>
</template>
<template v-else-if="page">
  <template v-if="page.groups">
    <div class="service-groups">
      <template v-for="[file,title,description] in [[page.file.split('/')[1],page.title,page.description], ...page.examples]" :key="file">
        <h2 v-if="page.groups[file]">{{ page.groups[file] }}</h2>
        <DemoBlock :file="page.id+'/'+file" :title="title" :description="description" />
      </template>
    </div>
  </template>
  <template v-else>
  <DemoBlock :key="page.id" :file="page.file" :title="page.title" :description="page.description" />

  <DemoBlock v-for="[file,title,description] in page.examples" :key="file" :file="page.file.split('/')[0]+'/'+file" :title="title" :description="description"/>
  </template>
  <h2>{{ page.groups ? '调用参考' : 'API' }}</h2>
  <ApiTables v-if="id==='tree-select'" :sections="[['父级选择规则',['模式','点击父级名称','提交值'],[
    ['默认 / multiple','选择父级自身','单个键 / 键数组'],
    ['leaf-only','只展开或收起，优先于勾选模式','仅末级键'],
    ['checkable','联动可用子项，部分选中时父级半选','全选节点键，含选满的父级'],
    ['checkable + check-strictly','独立勾选父级','仅手动勾选的键']
  ]]]"/>
  <ApiTables :sections="page.sections"/>
  <p v-if="['col','row','icon','loading','scrollbar'].includes(id)">
    <a v-if="id==='col'||id==='row'" href="#/css-api/topic-2">查看响应式断点</a>
    <a v-else href="#/css-api/topic-1">查看公共类名与主题变量</a>
    <a v-if="id==='icon'" href="#/css-api/topic-3"> · 查看公共动效</a>
  </p>
</template>
</template>
<style scoped>
.service-groups h2 { margin: 2rem 0 1rem; font-size:1.25rem; display:flex; align-items:center; gap:.65rem }
.service-groups h2::before { content:''; width:.24rem; height:1em; background:var(--sgo-color-primary); border-radius:1rem }
</style>
`,Nc=`<script setup lang="ts">
import {ref} from 'vue';
import {SgoButton,SgoConfigProvider} from '../src';
import DemoIcon from './DemoIcon.vue';
const radius=ref('0.5rem');
const values=['0','0.25rem','0.5rem','0.75rem','1rem'];
<\/script>
<template><article class="radius-examples"><h3>Radius / 圆角</h3><p>默认 0.5rem。局部 radius 优先于提供器，未设置则继承主题。round 和 circle 保持胶囊与正圆，不受 radius 影响。</p><div class="radius-row"><div v-for="value in values" :key="value"><SgoButton color="primary" variant="solid" :style="{borderRadius:value}">{{value}}</SgoButton><pre>{{\`<SgoButton color="primary" variant="solid" style="border-radius:\${value}">\${value}</SgoButton>\`}}</pre></div></div><label>全局圆角 <select v-model="radius"><option v-for="value in values" :key="value">{{value}}</option></select></label><SgoConfigProvider :radius="radius"><div class="radius-row"><SgoButton>继承全局圆角</SgoButton><SgoButton style="border-radius:0">局部直角覆盖</SgoButton><SgoButton aria-label="新增"><DemoIcon/></SgoButton><SgoButton shape="round">胶囊固定</SgoButton><SgoButton aria-label="新增" shape="circle"><DemoIcon/></SgoButton></div></SgoConfigProvider><pre>{{\`<SgoConfigProvider radius="\${radius}">
  <SgoButton>继承全局圆角</SgoButton>
  <SgoButton style="border-radius:0">局部直角覆盖</SgoButton>
  <SgoButton aria-label="新增"><DemoIcon /></SgoButton>
  <SgoButton shape="round">胶囊固定</SgoButton>
  <SgoButton aria-label="新增" shape="circle"><DemoIcon /></SgoButton>
</SgoConfigProvider>\`}}</pre></article></template>
<style scoped>.radius-row{display:flex;flex-wrap:wrap;gap:1rem;margin:1rem 0}.radius-row>div{min-width:0;max-width:100%}pre{white-space:pre-wrap;overflow-wrap:anywhere}.radius-examples label{display:flex;gap:1rem;align-items:center}</style>
`,Pc=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
const sections:[string,string[],string[][]][]=[["属性",["名称","类型","说明"],
  [["v-model","SgoCheckboxValue[]","默认空数组，按选中顺序保存"],
  ["name","string","各复选框共享的原生表单字段名"],
  ["min / max","number","限制用户操作，不修正外部传入的数组"],
  ["show-select-all","boolean","只统计可用项，全选或取消会越界时禁用该操作"],
  ["options","选项数组","支持原始值或含 label、value、disabled 的对象，值需唯一"],
  ["field-names","ChoiceFields","映射 label、value 和 disabled 的字段名"],
  ["variant","default / border / button","默认、边框或按钮外观"],
  ["vertical / gap","boolean / number 或 string","纵向排列及选项间距，数字按 px 处理"],
  ["size / disabled","SgoSize / boolean","继承全局配置，禁用分组时子项不可操作"]]],
  ["事件",["名称","参数"],
  [["change","更新后的完整数组"]]],
  ["插槽",["名称","说明"],
  [["default","手动编写子项，优先于 options"],
  ["option","options 模式提供 option、raw、checked"]]]]
<\/script>
<template>
<DemoBlock file="checkbox/GroupBasic" title="基础复选组" description="组内仍是 Checkbox，整组用一个数组保存选中值。取消最后一项后返回空数组。" />
<DemoBlock file="checkbox/Options" title="选项数组与单项禁用" description="保留数字值，包括 0。禁用项不能切换。" />
<DemoBlock file="checkbox/All" title="全选与半选" description="只统计两项可用渠道，取消全选保留已锁定的站内信。" />
<DemoBlock file="checkbox/Limit" title="数量限制" description="至少保留一项，最多选两项。到达边界后仅禁用会越界的操作。" />
<DemoBlock file="checkbox/Fields" title="字段映射与纵向排列" description="从接口读取字段。gap 可传数字或带单位的 CSS 长度。" />
<DemoBlock file="checkbox/GroupSizes" title="三档尺寸" description="用按钮组切换小号、中号和大号，仅影响当前示例。" />
<DemoBlock file="checkbox/Variants" title="按钮与边框" description="带边框保留复选框，按钮式用底色和边框表示选中。点击任意一行的「短信」，对比三种外观的选中效果。" />
<DemoBlock file="checkbox/GroupForm" title="必填校验与重置" description="提交空数组时在组下方提示。重置恢复初始选项。" />

<h2>API</h2>
<ApiTables :sections="sections"/>
</template>
`,Fc=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
const sections:[string,string[],string[][]][]=[["属性",["名称","类型","说明"],
  [["v-model","SgoCheckboxValue","默认 false，组内由外层数组控制"],
  ["value","string / number / boolean","组内必填，原生提交时作为字段值"],
  ["true-value / false-value","SgoCheckboxValue","独立使用时的选中值与未选中值"],
  ["indeterminate","boolean","半选外观，不改变绑定值"],
  ["variant","default | border | button","普通、边框或按钮式，局部设置优先于分组"],
  ["size / disabled","SgoSize / boolean","继承全局配置，禁用分组时子项不可操作"],
  ["name / required","原生属性","提交字段名和原生必填校验"]]],
  ["事件",["名称","参数"],
  [["change","当前项的选中值或未选中值"]]],
  ["插槽",["名称","说明"],
  [["default","选项文字或自定义内容"]]],
  ["原生属性",["透传目标","参考"],
  [["input","https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/input/checkbox"]]]]
<\/script>
<template>
<DemoBlock file="checkbox/Basic" title="基础用法" description="一个复选框绑定一个布尔值。需要用数组统一管理多项时使用 CheckboxGroup。" />
<DemoBlock file="checkbox/Disabled" title="禁用状态" description="对比禁用后的选中和未选中状态。" />
<DemoBlock file="checkbox/Custom" title="自定义值" description="将选中和未选中状态映射到业务字段。" />
<DemoBlock file="checkbox/Mixed" title="半选状态" description="indeterminate 只改变显示。第一次点击后由应用切换为确定状态。" />
<DemoBlock file="checkbox/Sizes" title="三档尺寸" description="用按钮组切换小号、中号和大号，仅影响当前示例。" />
<DemoBlock file="checkbox/Border" title="带边框" description="variant 为 border 时保留复选标记，点击边框内任意位置都可切换。" />
<DemoBlock file="checkbox/Agreement" title="必填与提交" description="勾选后提交，取消时会在下方提示。" />
<p><a href="#/checkbox-group">查看复选组的选项配置、布局和表单校验</a></p>
<h2>API</h2>
<ApiTables :sections="sections"/>
</template>
`,Ic=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
const sections:[string,string[],string[][]][]=[["属性",["名称","类型","说明"],
  [["controls / controls-position","boolean / both、right","默认 right，both 分置两侧，controls 为 false 时隐藏"],
  ["v-model","number | null","清空返回 null"],
  ["allowClear / keyboard / changeOnWheel","boolean","清空返回 null。默认允许方向键步进，滚轮步进需主动开启。"],
  ["precision","number","提交时舍入至 0 到 15 位小数，编辑时保留输入"],
  ["min / max / step","数字","范围和步进，step 也支持 any"],
  ["readonly / required","布尔值","只读与必填"],
  ["width / radius","数字或字符串","数字按 px 处理"],
  ["status","SgoValidationStatus","error 标记无效，warning 仅提示。校验失败时优先显示错误。"],
      ["variant","SgoFieldVariant","outlined、filled、borderless、underlined。默认继承全局配置。"],
  ["prefix / suffix","string / 插槽","前后缀只用于展示，清空后仍返回 null。"],
  ["size / disabled","尺寸 / 布尔值","默认继承全局配置"]]],
  ["事件",["名称","说明"],
  [["change","提交数值或 null"]]],
  ["方法",["名称","说明"],[["focus() / blur()","聚焦或移出输入框"]]],
  ["实例属性",["名称","类型","说明"],[["input","HTMLInputElement | undefined","原生输入元素"]]]]
<\/script>
<template>
<DemoBlock file="number/Amount" title="数值与步进" description="支持负数和小数，清空后模型为 null。" />
<DemoBlock file="number/Details" title="金额与单位" description="前后缀只用于展示，清空后仍返回 null。" />
<DemoBlock file="number/Price" title="金额与小数精度" description="输入 1.005 后移出焦点，金额保留两位小数。清空后显示未报价。" />
<DemoBlock file="number/Controls" title="步进按钮" description="第一项聚焦后可滚轮步进或清空。第二项左右步进。第三项只允许直接输入。" />
<DemoBlock file="number/Range" title="范围校验" description="输入 1 到 24 的整数。超出范围时保留输入并在下方提示。" />
<h2>API</h2>
<ApiTables :sections="sections"/>
</template>
`,Lc=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
const sections: [string, string[], string[][]][] = [
  [
    '属性',
    ['名称', '类型', '说明'],
    [
      ['tokens', 'Record<string, string>', '局部覆盖 --sgo- 开头的主题变量，优先于同名主题属性。'],
      ['locale', 'SgoLocale', '默认 zhCN。可传 enUS 或自定义语言包，只影响组件内置文案。'],
      ['icons', 'SgoIconRegistry', '按名称注册图标，嵌套时仅替换同名项。示例见 Icon 图标。'],
      ['size', 'small | medium | large', '默认 medium。组件自身优先，其次是最近显式指定尺寸的提供器。'],
      ['disabled', 'boolean', '未传时继承上层，显式 false 可解除禁用。'],
      ['loading', 'LoadingConfig', 'indicator 设置图形，delay 设置延迟毫秒数，嵌套时按字段继承。'],
      ['button', '{ autoInsertSpace?: boolean }', '双汉字间距默认开启，局部配置优先。'],
      ['variant', 'SgoFieldVariant', '输入与选择控件外观，默认 outlined，局部设置优先。'],
      ['compact', 'boolean', '紧凑主题。省略时继承，显式 false 恢复常规密度。'],
      ['theme', 'light | dark', '通过容器内的 CSS 变量切换明暗模式。'],
      ['colors', 'SgoPalette', '覆盖 primary、success、warning、danger、info 中指定的颜色。'],
      ['primary', 'string', '单独指定主色时优先于 colors.primary，彩色实心按钮默认白字。'],
      ['radius', 'number | string', '数字按 px 处理，也可传 0.5rem 等 CSS 长度。'],
      ['font-family', 'string', '设置字体栈，字体文件由应用提供。'],
    ],
  ],
  ['插槽', ['名称', '说明'], [['default', '接收配置的子树。提供器渲染为 div 容器。']]],
]
<\/script>
<template>
  <h2>应用级配置</h2>
  <p>
    在 App.vue
    中包裹路由视图，让所有页面共享配置。只想修改某个区域时，在该区域再放一个提供器，按需覆盖单项配置。
  </p>
  <pre class="root-example"><code>&lt;script setup lang="ts"&gt;
import { SgoConfigProvider, zhCN } from 'sgo-ui'
&lt;/script&gt;

&lt;template&gt;
  &lt;SgoConfigProvider :locale="zhCN" size="medium" :radius="8"&gt;
    &lt;RouterView /&gt;
  &lt;/SgoConfigProvider&gt;
&lt;/template&gt;</code></pre>
  <DemoBlock
    file="provider/Scope"
    title="统一尺寸与单项覆盖"
    description="切换尺寸，输入框和搜索按钮同步变化。重置按钮显式设置了 small，始终保持小号。"
  />
  <DemoBlock
    file="provider/Locale"
    title="切换组件语言"
    description="观察日期占位符和空状态文案，打开日历查看星期。切换只影响下方区域，业务文案由应用翻译。"
  />
  <DemoBlock
    file="provider/Nested"
    title="嵌套配置与禁用"
    description="外层禁用计划名称编辑。内层显式传入 disabled 为 false，保留解锁入口。"
  />
  <DemoBlock file="provider/Fields" title="字段外观与局部覆盖" description="切换统一外观，最后一个输入框始终保留描边。按钮和标签沿用各自的外观。" />
  <DemoBlock file="provider/Feedback" title="字段反馈" description="警告提示风险，错误同时标记输入无效。切换状态不会清空字段。" />
  <DemoBlock file="provider/Compact" title="紧凑主题" description="保持 medium 尺寸，开启 compact 后控件基准高度从 32px 降到 28px，间距也随之缩小。输入内容后切换主题，当前值会保留。需要连接边框时请用 SpaceCompact。" />
  <DemoBlock
    file="provider/Theme"
    title="明暗主题对照"
    description="两侧共享同一份数据。修改名称或切换同步，可对比相同状态下的配色。"
  />
  <DemoBlock
    file="provider/Swatches"
    title="语义色板"
    description="同一组业务状态在浅色与深色面板中的显示效果。"
  />
  <DemoBlock
    file="provider/Palette"
    title="跨组件配色"
    description="按钮和开关使用 primary，完成态进度条使用 success。切换方案对比两种语义色。"
  />
  <h2>函数式服务与配置</h2>
  <p>
    在提供器的子组件中调用 useMessage、useDialog 等组合式函数。静态服务默认挂载到
    body，无法自动取得当前子树的配置。<a href="#/services">查看函数式调用示例</a>
  </p>
  <h2>API</h2>
  <ApiTables :sections="sections" />
</template>
<style scoped>
.root-example {
  max-width: 100%;
  overflow: auto;
  padding: 1rem;
  background: var(--sgo-color-bg-container);
  border: 1px solid var(--sgo-color-border);
  border-radius: var(--sgo-border-radius);
  line-height: 1.7;
}
p {
  line-height: 1.75;
}
</style>
`,Rc=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
const sections:[string,string[],string[][]][]=[["属性",["名称","类型","说明"],
  [["v-model","RadioValue 或 null","一个字符串、数字或布尔值，null 表示未选"],
  ["name / required","string / boolean","原生组名默认自动生成，必填时需选一项"],
  ["options","选项数组","支持原始值或含 label、value、disabled 的对象，值需唯一"],
  ["field-names","ChoiceFields","映射 label、value 和 disabled 的字段名"],
  ["button-style","outline / solid","按钮式选中样式，默认描边"],
  ["block","boolean","横向等分父级宽度"],
  ["variant","default / border / button","默认、边框或按钮外观"],
  ["vertical / gap","boolean / number 或 string","纵向排列及选项间距，数字按 px 处理"],
  ["size / disabled","SgoSize / boolean","继承全局配置，禁用分组时子项不可操作"]]],
  ["事件",["名称","参数"],
  [["change","选中项的原始值"]]],
  ["插槽",["名称","说明"],
  [["default","手动编写子项，优先于 options"],
  ["option","options 模式提供 option、raw、checked"]]]]
<\/script>
<template>
<DemoBlock file="radio/GroupBasic" title="基础单选组" description="共用一个 v-model，无需给每个子项重复设置 name。" />
<DemoBlock file="radio/Options" title="选项数组与单项禁用" description="使用数字值，0 代表基础版。" />
<DemoBlock file="radio/Fields" title="映射接口字段" description="将 id、title、locked 映射为选项值、名称和禁用状态。" />
<DemoBlock file="radio/Vertical" title="纵向排列" description="vertical 只改变排列方向，适合逐项阅读较长的选项。" />
<DemoBlock file="radio/GroupSizes" title="三档尺寸" description="用按钮组切换小号、中号和大号，仅影响当前示例。" />
<DemoBlock file="radio/Buttons" title="按钮式单选" description="block 让选项等分整行。button-style 设为 solid 时选中项实心显示，可用方向键切换周期。" />
<DemoBlock file="radio/Plans" title="自定义选项卡片" description="通过 option 插槽展示名称与容量。" />
<DemoBlock file="radio/GroupForm" title="整组禁用与必填" description="提交空值后查看字段下方的校验信息。" />

<h2>API</h2>
<ApiTables :sections="sections"/>
</template>
`,zc=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
const sections:[string,string[],string[][]][]=[["属性",["名称","类型","说明"],
  [["v-model","RadioValue 或 null","独立使用时保存选中的值"],
  ["value","string / number / boolean","必填，组内唯一，动态绑定保留原始类型"],
  ["RadioGroup · orientation / optionType","horizontal | vertical / default | button","优先于 vertical 与 variant"],
  ["variant","default | border | button","普通、边框或按钮式，局部设置优先于分组"],
  ["size / disabled","SgoSize / boolean","继承全局配置，禁用分组时子项不可操作"],
  ["name / required","原生属性","提交字段名和原生必填校验"]]],
  ["事件",["名称","参数"],
  [["change","选中项的原始值"]]],
  ["插槽",["名称","说明"],
  [["default","选项文字或自定义内容"]]],
  ["原生属性",["透传目标","参考"],
  [["input","https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/input/radio"]]]]
<\/script>
<template>
<DemoBlock file="radio/Basic" title="基础单选" description="同一组使用相同的 name，Tab 进入后用方向键切换。" />
<DemoBlock file="radio/Disabled" title="禁用与已选状态" description="禁用项保留原值。启用后可以重新选择。" />
<DemoBlock file="radio/Boolean" title="布尔值与变更事件" description="通过动态绑定传入布尔值，选中 false 也表示已作出选择。" />
<DemoBlock file="radio/Sizes" title="尺寸" description="用按钮组切换小号、中号和大号，仅影响当前示例。" />
<DemoBlock file="radio/BorderRadio" title="带边框的单选项" description="点击整项可选择。" />
<DemoBlock file="radio/Native" title="原生提交" description="name 是提交字段名。按方向键切换，再提交查看字段值。" />
<p><a href="#/radio-group">查看单选组的选项配置、布局和表单校验</a></p>
<h2>API</h2>
<ApiTables :sections="sections"/>
</template>
`,Bc=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
const sections:[string,string[],string[][]][]=[["属性",["名称","类型","说明"],
  [["v-model","SelectValue / SelectValue[] / null","单选清空为 null，多选清空为 []"],
  ["placeholder / search-placeholder / empty-text","string","选择、搜索、无结果提示"],
  ["name","string","表单字段名，多选提交同名的多个值"],
  ["status","default / error / success / warning","选择框状态"],
  ["field-names","对象","映射 label、value、group、disabled、keywords"],
  ["show-overflow-tooltip / collapse-tags-tooltip","boolean","默认开启，分别控制截断和折叠提示"],
  ["options / selected-options","SelectSource[]","支持原始值、标准对象和映射对象。分页回显项共用 field-names"],
  ["maxTagTextLength","number","多选标签超过指定字符数时省略，悬停查看全文。自定义标签自行处理。"],
      ["defaultValue","同模型","未绑定模型时的初始值。"],
      ["autoComplete / maxLength","string / number","设置原生搜索框的自动填充提示和最大输入长度。"],
      ["maxCount / maxTagCount","number","多选上限和可见标签数，优先于 multipleLimit 与 collapseTags，零分别表示禁止新增或仅显示计数。"],
  ["showSearch / allowClear","boolean","优先于 searchable 与 clearable。远程搜索始终可输入。"],
  ["multiple / multiple-limit","boolean / number","多选与数量上限"],
  ["collapse-tags / show-select-all","number / boolean","默认显示 1 项，0 表示全部显示。全选默认关闭"],
  ["searchable / remote","boolean","本地或远程查询"],
  ["filter-method","(query, option) => boolean","自定义匹配"],
  ["clearable / disabled-keys","boolean / 数组","清空保留禁用项"],
  ["load-error / load-more-error","boolean | string","查询或翻页失败传 true，默认显示「加载失败」。传字符串自定义，重试时清空。"],
  ["loading / has-more","Loading / boolean","查询期间暂停选择，追加时仍可选已有项。短列表自动补页，到末页关闭 has-more"],
  ["virtual-item-height","number","固定选项高度（像素），启用虚拟滚动。分组时回退至完整列表。"],
  ["v-model:open / default-open","boolean","受控展开值与非受控初始值"],
  ["popup-match-select-width","boolean | number","默认跟随触发器。false 按内容撑开，数字为 px，至少与触发器等宽"],
  ["placement / max-listbox-height","auto、top、bottom、topLeft、topRight、bottomLeft、bottomRight / CSS 长度","方向和列表高度"],
  ["width / radius","CSS 长度","宽度与圆角"],
  ["variant","SgoFieldVariant","outlined、filled、borderless、underlined。默认继承全局配置。"],
  ["size / disabled","SgoSize / boolean","默认继承全局尺寸与禁用状态"],
  ["required","boolean","标记必填，配合 FormItem 按选中值校验。需要必填星号时在 FormItem 上声明 required。"]]],
  ["事件",["名称","说明"],
  [["change / clear / remove-tag","当前值、无参数、移除项的值"],
  ["update:open / open-change","请求展开或收起，参数为 boolean"],
  ["retry","当前搜索词，首屏为空字符串"],
  ["search / load-more / visible-change","关键词、分页请求、展开状态"]]],
  ["插槽",["名称","说明"],
  [["panel","替换选项列表，接收 query 与 close"],
  ["search","query、update、close"],
  ["collapse / suffix","隐藏选项 options、展开状态 open 与加载状态 loading"],
  ["option","option、raw、selected、disabled"],
  ["label / tag","单选回显 / 多选标签，提供 option 与原始数据 raw"],
  ["empty / loading / header / footer / prefix","空状态、加载、面板顶部与底部、前缀"]]],
  ["方法",["名称","说明"],
  [["focus / blur / open / close / clear","通过模板引用调用"]]]]
<\/script>
<template>
<DemoBlock file="select/Basic" title="基础单选" description="通过 options 提供名称和值，v-model 保存当前选项的值。" />
<DemoBlock file="select/Search" title="基础搜索" description="输入“州”或“hangzhou”筛选分组中的城市。禁用项不可选。" />
<DemoBlock file="select/Popup" title="加宽面板与外部控制" description="字段只显示城市名。用按钮控制展开，查看右对齐的 256px 面板中的城市代码。" />
<DemoBlock file="select/Appointment" title="预约时段" description="按 30 分钟生成时段，已约满的选项不可选。清空后返回 null。" />
<DemoBlock file="select/Multiple" title="基础多选" description="上海旁的 +2 表示另有两座城市。悬停或聚焦可查看深圳和杭州，移除选项后数量随之更新。" />
<DemoBlock file="select/Disabled" title="禁用与锁定" description="禁用整个控件或锁定部分值。清空时保留锁定项。" />
<DemoBlock file="select/Sizes" title="三档尺寸" description="用按钮组切换小号、中号和大号，仅影响当前示例。" />
<DemoBlock file="select/States" title="加载与空列表" description="打开第一个选择器查看请求中的提示，再打开第二个查看无匹配项的提示。" />
<DemoBlock file="select/Fields" title="接口字段映射" description="将接口中的 id、name 和 archived 直接映射到选项。" />
<DemoBlock file="select/Limit" title="选择上限" description="最多选择两项。移除一项后可以重新选择。" />
<DemoBlock file="select/Collapse" title="折叠与全选" description="悬停或聚焦 +N 查看隐藏项。全选只处理筛选结果。" />
<DemoBlock file="select/Long" title="长文本省略" description="单选按宽度省略，多选用 maxTagTextLength 保留前六个字符，悬停查看全文。切换到财务部可对比短文本。" />
<DemoBlock file="select/Label" title="自定义选项与单选回显" description="输入 D02 按工号搜索。列表显示姓名和部门，选中后只保留工号和姓名。" />
<DemoBlock file="select/Tags" title="自定义多选标签" description="标签保留姓名，折叠部分显示剩余人数。悬停查看其余成员。" />
<DemoBlock file="select/Panel" title="自定义搜索面板" description="在面板顶部搜索城市。搜索框的清空按钮清除关键词，选择框的清空按钮移除已选城市。" />
<DemoBlock file="select/Virtual" title="一万个仓位" description="固定每行高度为 36 像素。拖动滚动条或搜索仓位，列表仅渲染可见区和缓冲区。" />
<DemoBlock file="select/Remote" title="成员搜索与分页" description="进入示例即加载成员。切换「首屏失败」后展开列表，点击重试或按 Enter。切换「翻页失败」后滚到底部，前 10 位仍可选择。输入「周」搜索，输入「无」查看空结果。" />
<h2>API</h2>
<ApiTables :sections="sections"/>
</template>
`,Vc=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
const sections:[string,string[],string[][]][]=[["属性",["名称","类型","说明"],
  [["Space · size","small | medium | large | number | [水平, 垂直]","预设 8、16、24px，默认 small"],
  ["Space · separator","string / 插槽","只在可见项之间插入装饰分隔符"],
  ["Space · align / wrap","start、center、end、baseline、stretch / boolean","对齐方式与横向自动换行"],
  ["orientation / block","horizontal | vertical / boolean","两种布局均支持方向与占满行宽"],
  ["SpaceCompact · variant","SgoButtonVariant","按钮可局部覆盖"],
  ["color","SgoButtonColor","与 variant 成对设置组内预设色"],
  ["vertical","boolean","纵向排列"],
  ["size","small | medium | large","继承全局尺寸"],
  ["disabled","boolean","禁用控件"]]],
  ["插槽",["名称","说明"],
  [["default","子组件"]]]]
<\/script>
<template>
<DemoBlock file="space/Basic" title="操作间距" description="Space 默认间距 8px，窄屏时可换行。" />
<DemoBlock file="space/Vertical" title="纵向排列" description="设置 orientation 为 vertical，让会议名称、时间和地点从上到下等距排列。" />
<DemoBlock file="space/Details" title="行内分隔" description="仅在相邻项目间显示分隔符。" />
<DemoBlock file="space/Compact" title="紧凑组合" description="SpaceCompact 连接输入框与搜索按钮，保留各自的焦点和尺寸。输入「品牌」后按回车或点击搜索。需要缩小整套控件与间距时，请用 ConfigProvider 的 compact。" />
<DemoBlock file="space/Horizontal" title="纵向紧凑组合与禁用" description="两个输入框共用相邻边框。填写成员信息后勾选「禁用整组」，两个字段都保留当前值。" />
<DemoBlock file="space/GroupSizes" title="三档尺寸" description="用按钮组切换小号、中号和大号，仅影响当前示例。" />
<DemoBlock file="space/Custom" title="分组配色与局部覆盖" description="同组共享实心外观和圆角。最后一项显式指定危险操作，使用主题危险色。" />
<h2>API</h2>
<ApiTables :sections="sections"/>
</template>
`,Hc=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
const sections:[string,string[],string[][]][]=[["属性",["名称","类型","说明"],
  [["v-model","boolean","开关值"],
  ["loading","Loading","加载时禁止操作"],
  ["required","boolean","开启原生必填约束，提交时必须为开启状态"],
  ["checkedChildren / unCheckedChildren","string / 插槽","切换时保留较长文案的宽度。"],
  ["size / disabled","尺寸 / 布尔值","默认继承全局配置"]]],
  ["事件",["名称","说明"],
  [["change","切换后的布尔值"]]],
  ["插槽",["名称","说明"],
  [["default","开关说明"]]]]
<\/script>
<template>
<DemoBlock file="switch/Basic" title="开关状态" description="短标签放在默认插槽中，与开关保持相邻。点击文字或聚焦后按空格键均可切换。" />
<DemoBlock file="switch/Details" title="状态文字" description="切换时保留较长文案的宽度。" />
<DemoBlock file="switch/Sizes" title="轨道尺寸" description="小号为 28×16px，中号和大号共用 44×22px 轨道。" />
<DemoBlock file="switch/States" title="禁用与加载" description="加载和禁用期间不可切换。" />
<DemoBlock file="switch/Save" title="异步保存与失败恢复" description="切换通知开关，首次保存模拟失败并恢复原值。再次切换会保存成功，等待期间不能重复提交。" />
<h2>API</h2>
<ApiTables :sections="sections"/>
</template>
`,Uc=`<script setup lang="ts">
import DemoBlock from './DemoBlock.vue'
import ApiTables from './ApiTables.vue'
const sections:[string,string[],string[][]][]=[["属性",["名称","类型","说明"],
  [["trigger","hover、focus、click、contextMenu、manual 或数组","默认悬停或聚焦"],
  ["v-model:open / default-open","boolean","受控状态与非受控初始值，open 优先"],
  ["arrow","boolean | { pointAtCenter?: boolean }","默认显示箭头，可指定指向中心"],
  ["color / z-index","string / number","CSS 背景色与浮层层级"],
  ["auto-adjust-overflow","boolean","默认自动翻转和避让"],
  ["mouse-enter-delay / mouse-leave-delay","number","默认均为 0.1 秒"],
  ["title","string | number","提示内容，支持 title 插槽"],
  ["v-model:visible","boolean","控制面板显示"],
  ["effect / offset","light、dark / number","配色与间距，默认 12px"],
  ["content","string","文字或 content 插槽"],
  ["placement","SgoPlacement","默认 top"],
  ["max-width","number | string","默认 250px"],
  ["show-delay / hide-delay","number","毫秒，显式传入时优先于秒数"],
  ["disabled / overflow-only","boolean","禁用或仅溢出显示"]]],
  ["事件",["名称","参数","说明"],
  [["update:open / open-change","boolean","请求打开或关闭"],["update:visible","boolean","同步 v-model:visible"],["visible-change","boolean","显示时为 true，关闭时为 false"]]],
  ["插槽",["名称","说明"],
  [["default / title / content","触发元素与自定义提示内容"]]],
  ["方法",["名称","说明"],
  [["show / hide","显示或关闭提示"]]]]
<\/script>
<template>
<DemoBlock file="tooltip/Basic" title="基础提示" description="悬停或聚焦显示，Esc 关闭。" />
<DemoBlock file="tooltip/Position" title="十二个方向" description="面板在可用空间不足时自动调整方向。" />
<DemoBlock file="tooltip/Arrow" title="箭头与颜色" description="比较边缘对齐、指向中心和隐藏箭头。最后一个示例关闭自动避让。" />
<DemoBlock file="tooltip/Triggers" title="组合触发与延迟" description="第一个按钮支持聚焦或右键。第二个按钮悬停半秒后显示。" />
<DemoBlock file="tooltip/Overflow" title="仅在截断时显示" description="完整显示的短文本不会弹出提示。" />
<DemoBlock file="tooltip/TipClick" title="点击与受控显示" description="点击触发后可用 Esc 关闭。手动模式由业务状态控制。" />
<h2>API</h2>
<ApiTables :sections="sections"/>
</template>
`;export{Gs as $,Wn as $a,U as $c,Wr as $i,Wa as $n,Ut as $o,Wi as $r,Ue as $s,Go as $t,mc as A,pr as Aa,fe as Ac,pi as Ai,f as Al,mo as An,pn as Ao,pa as Ar,ft as As,ms as At,ic as B,rr as Ba,ne as Bc,ri as Bi,n as Bl,ro as Bn,nn as Bo,ra as Br,nt as Bs,is as Bt,xc as C,br as Ca,ye as Cc,bi as Ci,y as Cl,xo as Cn,bn as Co,ba as Cr,yt as Cs,xs as Ct,_c as D,gr as Da,he as Dc,gi as Di,h as Dl,_o as Dn,gn as Do,ga as Dr,ht as Ds,_s as Dt,vc as E,_r as Ea,ge as Ec,_i as Ei,g as El,vo as En,_n as Eo,_a as Er,gt as Es,vs as Et,lc as F,cr as Fa,se as Fc,ci as Fi,s as Fl,co as Fn,cn as Fo,ca as Fr,st as Fs,ls as Ft,$s as G,Qn as Ga,Z as Gc,Qr as Gi,Qa as Gn,Zt as Go,Qi as Gr,Ze as Gs,$o as Gt,nc as H,tr as Ha,ee as Hc,ti as Hi,e as Hl,to as Hn,en as Ho,ta as Hr,et as Hs,ns as Ht,cc as I,sr as Ia,oe as Ic,si as Ii,o as Il,so as In,sn as Io,sa as Ir,ot as Is,cs as It,Xs as J,Yn as Ja,J as Jc,Yr as Ji,Ya as Jn,Jt as Jo,Yi as Jr,Je as Js,Xo as Jt,Qs as K,Zn as Ka,X as Kc,Zr as Ki,Za as Kn,Xt as Ko,Zi as Kr,Xe as Ks,Qo as Kt,sc as L,or as La,ae as Lc,oi as Li,a as Ll,oo as Ln,on as Lo,oa as Lr,at as Ls,ss as Lt,fc as M,dr as Ma,ue as Mc,di as Mi,u as Ml,fo as Mn,dn as Mo,da as Mr,ut as Ms,fs as Mt,dc as N,ur as Na,le as Nc,ui as Ni,l as Nl,uo as Nn,un as No,ua as Nr,lt as Ns,ds as Nt,gc as O,hr as Oa,me as Oc,hi as Oi,m as Ol,go as On,hn as Oo,ha as Or,mt as Os,gs as Ot,uc as P,lr as Pa,ce as Pc,li as Pi,c as Pl,lo as Pn,ln as Po,la as Pr,ct as Ps,us as Pt,Ks as Q,Gn as Qa,W as Qc,Gr as Qi,Ga as Qn,Wt as Qo,Gi as Qr,We as Qs,Ko as Qt,oc as R,ar as Ra,ie as Rc,ai as Ri,i as Rl,ao as Rn,an as Ro,aa as Rr,it as Rs,os as Rt,Sc as S,xr as Sa,be as Sc,xi as Si,b as Sl,So as Sn,xn as So,xa as Sr,bt as Ss,Ss as St,yc as T,vr as Ta,_e as Tc,vi as Ti,_ as Tl,yo as Tn,vn as To,va as Tr,_t as Ts,ys as Tt,tc as U,er as Ua,$ as Uc,ei as Ui,eo as Un,$t as Uo,ea as Ur,$e as Us,ts as Ut,rc as V,nr as Va,te as Vc,ni as Vi,t as Vl,no as Vn,tn as Vo,na as Vr,tt as Vs,rs as Vt,ec as W,$n as Wa,Q as Wc,$r as Wi,$a as Wn,Qt as Wo,$i as Wr,Qe as Ws,es as Wt,Js as X,qn as Xa,K as Xc,qr as Xi,qa as Xn,Kt as Xo,qi as Xr,Ke as Xs,Jo as Xt,Ys as Y,Jn as Ya,q as Yc,Jr as Yi,Ja as Yn,qt as Yo,Ji as Yr,qe as Ys,Yo as Yt,qs as Z,Kn as Za,G as Zc,Kr as Zi,Ka as Zn,Gt as Zo,Ki as Zr,Ge as Zs,qo as Zt,Dc as _,Er as _a,Te as _c,Ei as _i,T as _l,Do as _n,En as _o,Ea as _r,Tt as _s,Ds as _t,zc as a,Rr as aa,Le as ac,Ri as ai,L as al,zo as an,Rn as ao,Ra as ar,Lt as as,zs as at,wc as b,Cr as ba,Se as bc,Ci as bi,S as bl,wo as bn,Cn as bo,Ca as br,St as bs,ws as bt,Ic as c,Fr as ca,Pe as cc,Fi as ci,P as cl,Io as cn,Fn as co,Fa as cr,Pt as cs,Is as ct,Nc as d,Mr as da,je as dc,Mi as di,j as dl,No as dn,Mn as do,Ma as dr,jt as ds,Ns as dt,Ur as ea,He as ec,Ui as ei,H as el,Wo as en,Un as eo,Ua as er,Ht as es,Ws as et,Mc as f,jr as fa,Ae as fc,ji as fi,A as fl,Mo as fn,jn as fo,ja as fr,At as fs,Ms as ft,Oc as g,Dr as ga,Ee as gc,Di as gi,E as gl,Oo as gn,Dn as go,Da as gr,Et as gs,Os as gt,kc as h,Or as ha,De as hc,Oi as hi,D as hl,ko as hn,On as ho,Oa as hr,Dt as hs,ks as ht,Bc as i,zr as ia,Re as ic,zi as ii,R as il,Bo as in,zn as io,za as ir,Rt as is,Bs as it,pc as j,fr as ja,de as jc,fi as ji,d as jl,po as jn,fn as jo,fa as jr,dt as js,ps as jt,hc as k,mr as ka,pe as kc,mi as ki,p as kl,ho as kn,mn as ko,ma as kr,pt as ks,hs as kt,Fc as l,Pr as la,Ne as lc,Pi as li,N as ll,Fo as ln,Pn as lo,Pa as lr,Nt as ls,Fs as lt,Ac as m,kr as ma,Oe as mc,ki as mi,O as ml,Ao as mn,kn as mo,ka as mr,Ot as ms,As as mt,Hc as n,Vr as na,Be as nc,Vi as ni,B as nl,Ho as nn,Vn as no,Va as nr,Bt as ns,Hs as nt,Rc as o,Lr as oa,Ie as oc,Li as oi,I as ol,Ro as on,Ln as oo,La as or,It as os,Rs as ot,jc as p,Ar as pa,ke as pc,Ai as pi,k as pl,jo as pn,An as po,Aa as pr,kt as ps,js as pt,Zs as q,Xn as qa,Y as qc,Xr as qi,Xa as qn,Yt as qo,Xi as qr,Ye as qs,Zo as qt,Vc as r,Br as ra,ze as rc,Bi as ri,z as rl,Vo as rn,Bn as ro,Ba as rr,zt as rs,Vs as rt,Lc as s,Ir as sa,Fe as sc,Ii as si,F as sl,Lo as sn,In as so,Ia as sr,Ft as ss,Ls as st,Uc as t,Hr as ta,Ve as tc,Hi as ti,V as tl,Uo as tn,Hn as to,Ha as tr,Vt as ts,Us as tt,Pc as u,Nr as ua,Me as uc,Ni as ui,M as ul,Po as un,Nn as uo,Na as ur,Mt as us,Ps as ut,Ec as v,Tr as va,we as vc,Ti as vi,w as vl,Eo as vn,Tn as vo,Ta as vr,wt as vs,Es as vt,bc as w,yr as wa,ve as wc,yi as wi,v as wl,bo as wn,yn as wo,ya as wr,vt as ws,bs as wt,Cc as x,Sr as xa,xe as xc,Si as xi,x as xl,Co as xn,Sn as xo,Sa as xr,xt as xs,Cs as xt,Tc as y,wr as ya,Ce as yc,wi as yi,C as yl,To as yn,wn as yo,wa as yr,Ct as ys,Ts as yt,ac as z,ir as za,re as zc,ii as zi,r as zl,io as zn,rn as zo,ia as zr,rt as zs,as as zt};