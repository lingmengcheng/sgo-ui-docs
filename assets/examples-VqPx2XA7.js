var e={Affix:`import { SgoAffix, SgoButton } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <div style={{ height: 160, overflow: 'auto' }}>
      <SgoAffix>
        <SgoButton>固定操作</SgoButton>
      </SgoAffix>
      <p style={{ height: 420 }}>向下滚动查看效果</p>
    </div>
  )
}
`,Alert:`import { SgoAlert } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoAlert title="草稿已保存" type="success" />
}
`,Anchor:`import { SgoAnchor } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <>
      <SgoAnchor
        links={[
          { href: '#intro', label: '简介' },
          { href: '#start', label: '开始' },
        ]}
      />
      <h2 id="intro">简介</h2>
      <h2 id="start">开始</h2>
    </>
  )
}
`,Autocomplete:`import { SgoAutocomplete } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoAutocomplete
      aria-label="城市"
      placeholder="输入城市"
      options={['北京', '南京', '上海']}
    />
  )
}
`,Avatar:`import { SgoAvatar } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoAvatar>林</SgoAvatar>
}
`,BackTop:`import { SgoBackTop } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <div style={{ height: '180vh' }}>
      向下滚动后返回顶部
      <SgoBackTop threshold={60} />
    </div>
  )
}
`,Badge:`import { SgoBadge, SgoAvatar } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoBadge count={8}>
      <SgoAvatar>林</SgoAvatar>
    </SgoBadge>
  )
}
`,BorderBeam:`import { SgoBorderBeam } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoBorderBeam style={{ padding: 24, borderRadius: 12 }}>
      新功能预览
    </SgoBorderBeam>
  )
}
`,Breadcrumb:`import { SgoBreadcrumb } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoBreadcrumb
      items={[{ label: '文档', href: '#docs' }, { label: '快速开始' }]}
    />
  )
}
`,Button:`import { useState } from 'react'
import { SgoButton } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [active, set] = useState(false)
  return (
    <div style={{display:"flex", gap:12}}>
    <SgoButton type="primary" onClick={() => set(!active)}>
      {active ? '已收藏' : '收藏'}
    </SgoButton>
    <SgoButton href="https://react.dev/" target="_blank" shape="round">React 文档</SgoButton>
    </div>
  )
}
`,Card:`import { SgoCard, SgoTag } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoCard title="个人资料" extra={<SgoTag>公开</SgoTag>}>
      修改后立即生效
    </SgoCard>
  )
}
`,Cascader:`import { useState } from 'react'
import { SgoCascader } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoCascader
        multiple
        label="地区" searchable allowClear name="region"
        options={[
          {
            value: 'east',
            label: '华东',
            children: [
              { value: 'sh', label: '上海' },
              { value: 'hz', label: '杭州' },
            ],
          },
          {
            value: 'south',
            label: '华南',
            children: [{ value: 'gz', label: '广州' }],
          },
        ]}
        onChange={(path) => show(path.map((keys) => keys.join(' / ')).join('、'))}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Checkbox:`import { useState } from 'react'
import { SgoCheckbox } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [active, set] = useState(false)
  return (
    <SgoCheckbox checked={active} onChange={set}>
      接收通知
    </SgoCheckbox>
  )
}
`,CheckboxGroup:`import { useState } from 'react'
import { SgoCheckboxGroup } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoCheckboxGroup
        options={['阅读', '编辑']}
        onChange={(v) => show(v.join('、'))}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Col:`import { SgoRow, SgoCol } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoRow gutter={12}>
      <SgoCol xs={24} md={6}>侧栏</SgoCol>
      <SgoCol xs={24} md={18}>内容</SgoCol>
    </SgoRow>
  )
}
`,Collapse:`import { SgoCollapse } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoCollapse
      items={[
        { value: 1, label: '草稿', content: '正在编辑的文档' },
        { value: 2, label: '已发布', content: '公开文档' },
      ]}
    />
  )
}
`,ConfigProvider:`import { SgoConfigProvider, SgoCard, SgoButton } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoConfigProvider size="large" theme="dark">
      <SgoCard title="深色主题">
        <SgoButton type="primary">确认</SgoButton>
      </SgoCard>
    </SgoConfigProvider>
  )
}
`,CountUp:`import { useState } from 'react'
import { SgoCountUp, SgoButton } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [active, set] = useState(false)
  return (
    <>
      <SgoCountUp value={active ? 320 : 120} />
      <SgoButton onClick={() => set(!active)}>切换数值</SgoButton>
    </>
  )
}
`,Descriptions:`import { SgoDescriptions } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoDescriptions
      items={[
        { label: '姓名', value: '小林' },
        { label: '权限', value: '编辑' },
      ]}
    />
  )
}
`,Divider:`import { SgoDivider } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoDivider>今天</SgoDivider>
}
`,Dropdown:`import { useState } from 'react'
import { SgoDropdown } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoDropdown
        label="状态"
        items={[
          { value: 1, label: '草稿' },
          { value: 2, label: '已发布' },
        ]}
        onSelect={(v) => show(v === 1 ? '草稿' : '已发布')}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Empty:`import { SgoEmpty } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoEmpty description="还没有文档" />
}
`,Form:`import { useState } from 'react'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoForm layout="horizontal" labelWidth={70} validate={(data) => String(data.get('name')).trim().length < 2 ? {name: '至少输入两个字符'} : {name: ''}} onFinish={(data) => show(String(data.get('name')))}>
        <SgoFormItem htmlFor="name" label="姓名">
          <SgoInput id="name" name="name" required />
        </SgoFormItem>
        <SgoButton htmlType="submit">提交</SgoButton>
      </SgoForm>
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Icon:`import { SgoIcon } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoIcon label="完成">✓</SgoIcon>
}
`,Image:`import { SgoImage } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoImage
      alt="暖橙图案"
      src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22220%22%3E%3Crect%20width%3D%22300%22%20height%3D%22220%22%20fill%3D%22%23d96538%22%2F%3E%3Ccircle%20cx%3D%22170%22%20cy%3D%22100%22%20r%3D%2280%22%20fill%3D%22peachpuff%22%2F%3E%3C%2Fsvg%3E"
    />
  )
}
`,ImageCropper:`import { useState } from 'react'
import { SgoImageCropper } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoImageCropper
        src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22220%22%3E%3Crect%20width%3D%22300%22%20height%3D%22220%22%20fill%3D%22%23d96538%22%2F%3E%3Ccircle%20cx%3D%22170%22%20cy%3D%22100%22%20r%3D%2280%22%20fill%3D%22peachpuff%22%2F%3E%3C%2Fsvg%3E"
        onCrop={(file) => show(file.size + ' 字节')}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,InfiniteScroll:`import { useState } from 'react'
import { SgoScrollbar, SgoInfiniteScroll } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [active, set] = useState(false)
  return (
    <SgoScrollbar style={{ height: 130 }}>
      {Array.from({ length: active ? 10 : 4 }, (_, i) => (
        <p key={i}>第 {i + 1} 项</p>
      ))}
      <SgoInfiniteScroll hasMore={!active} load={async () => set(true)} />
    </SgoScrollbar>
  )
}
`,Input:`import { useState } from 'react'
import { SgoInput } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoInput aria-label="关键词" placeholder="输入关键词" allowClear showCount maxLength={24} onChange={show} />
      <SgoInput aria-label="金额" placeholder="输入金额" inputMode="numeric"
        formatter={(value) => '¥' + value}
        parser={(value) => value.replace(/[^0-9]/g, '')} />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,InputNumber:`import { useState } from 'react'
import { SgoInputNumber } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoInputNumber
        min={0}
        defaultValue={2}
        aria-label="数量"
        onChange={(v) => show(String(v ?? '已清空'))}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Layout:`import { SgoLayout, SgoCard } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoLayout header="工作区" aside={<SgoCard>目录</SgoCard>}>
      <SgoCard>文档内容</SgoCard>
    </SgoLayout>
  )
}
`,Link:`import { SgoLink } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoLink href="#details">查看详情</SgoLink>
}
`,Loading:`import { SgoLoading } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoLoading text="正在读取文档" />
}
`,Marquee:`import { SgoMarquee } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoMarquee duration={8}>欢迎使用 SGO UI</SgoMarquee>
}
`,Masonry:`import { SgoMasonry, SgoCard } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoMasonry columns={2}>
      {[80, 120, 64, 96].map((h) => (
        <SgoCard key={h} style={{ height: h }}>
          {h}px
        </SgoCard>
      ))}
    </SgoMasonry>
  )
}
`,Menu:`import { useState } from 'react'
import { SgoMenu } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoMenu
        items={[
          { value: 1, label: '草稿', content: '正在编辑的文档' },
          { value: 2, label: '已发布', content: '公开文档' },
        ]}
        onChange={(v) => show(String(v))}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Pagination:`import { SgoPagination } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoPagination total={78} showSizeChanger showQuickJumper showTotal />
}
`,Popconfirm:`import { useState } from 'react'
import { SgoPopconfirm } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoPopconfirm
        label="移除"
        title="确认移除？"
        onConfirm={() => show('已移除')}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Popover:`import { SgoPopover } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoPopover label="说明">按 Escape 关闭</SgoPopover>
}
`,Progress:`import { SgoProgress } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoProgress percentage={72} />
}
`,QRCode:`import { SgoQRCode } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoQRCode
      errorLevel="H"
      value="https://lingmengcheng.github.io/sgo-ui-docs/"
      text="打开文档"
    />
  )
}
`,Radio:`import { SgoRadio } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoRadio name="visibility" value="private">
      仅自己可见
    </SgoRadio>
  )
}
`,RadioGroup:`import { useState } from 'react'
import { SgoRadioGroup } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoRadioGroup
        options={['仅自己', '团队']}
        defaultValue="团队"
        onChange={show}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Rate:`import { useState } from 'react'
import { SgoRate } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoRate onChange={(n) => show(n + ' 星')} />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Result:`import { SgoResult } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoResult title="保存成功" description="已更新个人资料" />
}
`,Scrollbar:`import { SgoScrollbar } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoScrollbar style={{ height: 150 }}>
      {Array.from({ length: 20 }, (_, i) => (
        <p key={i}>消息 {i + 1}</p>
      ))}
    </SgoScrollbar>
  )
}
`,Segmented:`import { useState } from 'react'
import { SgoSegmented } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoSegmented
        aria-label="视图"
        options={['列表', '网格']}
        defaultValue="列表"
        onChange={show}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Select:`import { useState } from 'react'
import { SgoSelect } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoSelect
        aria-label="状态"
        options={['草稿', '已发布', '已归档']}
        searchable
        allowClear
        showSelectAll maxTagCount={1}
        multiple
        onChange={(v) => show(v.join('、'))}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Skeleton:`import { useState } from 'react'
import { SgoSkeleton, SgoButton } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [active, set] = useState(false)
  return (
    <>
      <SgoSkeleton loading={!active}>内容就绪</SgoSkeleton>
      <SgoButton onClick={() => set(!active)}>切换</SgoButton>
    </>
  )
}
`,Slider:`import { useState } from 'react'
import { SgoSlider } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoSlider aria-label="音量" onChange={(v) => show(v + '%')} />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Space:`import { SgoSpace, SgoButton } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoSpace>
      <SgoButton>取消</SgoButton>
      <SgoButton type="primary">保存</SgoButton>
    </SgoSpace>
  )
}
`,SpaceCompact:`import { useState } from 'react'
import { SgoSpaceCompact, SgoInput, SgoButton } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoSpaceCompact>
        <SgoInput aria-label="搜索" onChange={show} />
        <SgoButton type="primary">搜索</SgoButton>
      </SgoSpaceCompact>
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Statistic:`import { SgoStatistic } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoStatistic title="访问次数" value={12345} />
}
`,Steps:`import { SgoSteps } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoSteps
      items={[
        { value: 1, label: '草稿', content: '正在编辑的文档' },
        { value: 2, label: '已发布', content: '公开文档' },
      ]}
    />
  )
}
`,Switch:`import { useState } from 'react'
import { SgoSwitch } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [active, set] = useState(false)
  return (
    <SgoSwitch checked={active} onChange={set}>
      自动同步
    </SgoSwitch>
  )
}
`,Table:`import { useState } from 'react'
import { SgoTable, SgoInput, SgoButton } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'
export default function App() {
  const [rows, set] = useState([
    { id: 1, name: '林' },
    { id: 2, name: '陈' },
    { id: 3, name: '李' },
  ])
  const [query, search] = useState('')
  const [order, reorder] = useState(['id', 'name'])
  const [count, select] = useState(0)
  return (
    <div>
      <SgoInput placeholder="筛选姓名" aria-label="筛选姓名" onChange={search} />
      <SgoTable
        caption="成员"
        data={rows}
        rowKey={(r) => r.id}
        bordered stripe highlightCurrentRow
        expandedRow={(row) => <span>成员编号 {row.id}</span>}
        pageSize={2}
        selectable={(row) => row.id !== 3}
        filter={(r) => r.name.includes(query)}
        onEdit={(next) => set(rows.map((row) => (row.id === next.id ? next : row)))}
        onColumnsChange={(columns) => reorder(columns.map((c) => c.key))}
        onSelectionChange={(keys) => select(keys.length)}
        columnOrder={order}
        columns={[{ key: 'id', title: '编号', sort: (a, b) => a.id - b.id }, {
                key: 'name',
                title: '姓名',
                editor: (row, commit, cancel) => (
                  <form
                    onSubmit={(event) => {
                      event.preventDefault()
                      commit({
                        ...row,
                        name: String(new FormData(event.currentTarget).get('name')),
                      })
                    }}
                  >
                    <SgoInput
                      aria-label="姓名"
                      name="name"
                      defaultValue={row.name}
                      required
                      autoFocus
                    />
                    <SgoButton htmlType="submit">保存</SgoButton>
                    <SgoButton onClick={cancel}>取消</SgoButton>
                  </form>
                ),
              },
        ]}
      />
      <output>已选 {count} 人</output>
    </div>
  )
}
`,Tabs:`import { SgoTabs } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoTabs lazy variant="card"
      items={[
        { value: 1, label: '草稿', content: '正在编辑的文档' },
        { value: 2, label: '已发布', content: '公开文档' },
      ]}
    />
  )
}
`,Tag:`import { useState } from 'react'
import { SgoTag } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [active, set] = useState(false)
  return <>{active ? '已移除' : <SgoTag onClose={() => set(true)}>重要</SgoTag>}</>
}
`,Text:`import { SgoText } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoText tone="secondary">上次修改于昨天</SgoText>
}
`,Timeline:`import { SgoTimeline, SgoTimelineItem } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoTimeline>
      <SgoTimelineItem time="09:00">创建</SgoTimelineItem>
      <SgoTimelineItem time="10:00">发布</SgoTimelineItem>
    </SgoTimeline>
  )
}
`,Tooltip:`import { SgoTooltip } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return <SgoTooltip placement="bottom" title="按 Escape 隐藏">悬停查看说明</SgoTooltip>
}
`,Tree:`import { useState } from 'react'
import { SgoTree } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoTree label="地区" virtual height={160}
        defaultExpandedKeys={['east']}
        options={[
          {
            value: 'east',
            label: '华东',
            children: [
              { value: 'sh', label: '上海' },
              { value: 'hz', label: '杭州' },
            ],
          },
          {
            value: 'south',
            label: '华南',
            children: [{ value: 'gz', label: '广州' }],
          },
        ]}
        onChange={show}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,TreeSelect:`import { useState } from 'react'
import { SgoTreeSelect } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoTreeSelect
        showSelectAll maxTagCount={1}
        showPath
        maxCount={2}
        multiple
        searchable
        allowClear
        label="城市"
        options={[
          {
            value: 'east',
            label: '华东',
            children: [
              { value: 'sh', label: '上海' },
              { value: 'hz', label: '杭州' },
            ],
          },
          {
            value: 'south',
            label: '华南',
            children: [{ value: 'gz', label: '广州' }],
          },
        ]}
        onChange={(values) => show(values.join('、'))}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Upload:`import { useState } from 'react'
import { SgoUpload } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoUpload
        aria-label="选择文件"
        onFiles={(files) => show(files.map((f) => f.name).join('、'))}
      />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,VirtualScroll:`import { SgoVirtualScroll } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoVirtualScroll
      height={200}
      itemHeight={36}
      items={Array.from({ length: 1000 }, (_, i) => i)}
      itemKey={(i) => i}
      renderItem={(i) => <span>第 {i + 1} 行</span>}
    />
  )
}
`,Watermark:`import { SgoWatermark } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoWatermark text="内部预览" style={{ height: 240 }}>
      文档预览
    </SgoWatermark>
  )
}
`,Row:`import { SgoRow, SgoCol } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoRow gutter={12}>
      <SgoCol span={6}>侧栏</SgoCol>
      <SgoCol span={18}>内容</SgoCol>
    </SgoRow>
  )
}
`,FormItem:`import { useState } from 'react'
import { SgoForm, SgoFormItem, SgoInput, SgoButton } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoForm onFinish={(data) => show(String(data.get('name')))}>
        <SgoFormItem htmlFor="name" label="姓名">
          <SgoInput id="name" name="name" required />
        </SgoFormItem>
        <SgoButton htmlType="submit">提交</SgoButton>
      </SgoForm>
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,TimelineItem:`import { SgoTimeline, SgoTimelineItem } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  return (
    <SgoTimeline>
      <SgoTimelineItem time="09:00">创建</SgoTimelineItem>
      <SgoTimelineItem time="10:00">发布</SgoTimelineItem>
    </SgoTimeline>
  )
}
`,DatePicker:`import { useState } from 'react'
import { SgoDatePicker } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'
export default function App() {
  const [label, set] = useState('')
  return (
    <div>
      <SgoDatePicker
        range
        aria-label="周期"
        disabledDate={(date) => new Date(date + 'T00:00:00Z').getUTCDay() === 0}
        onChange={(dates) => set(dates.filter(Boolean).join(' 至 '))}
      />
      <p>周日不可选</p>
      <p>跨月统计</p>
      <SgoDatePicker type="month" range defaultValue={['2026-04','2026-06']} aria-label="统计月份" />
      <output>{label}</output>
    </div>
  )
}
`,DateTimePicker:`import { useState } from 'react'
import { SgoDateTimePicker } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('2026-12-21T09:00')
  return (
    <div>
      <SgoDateTimePicker aria-label="开始时间" defaultValue="2026-12-21T09:00" minuteStep={15} onChange={show} />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,TimePicker:`import { useState } from 'react'
import { SgoTimePicker } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [result, show] = useState('')
  return (
    <div>
      <SgoTimePicker aria-label="时间" allowClear minuteStep={15} min="09:00" max="18:00" defaultValue="09:00" onChange={show} />
      <output aria-live="polite">{result}</output>
    </div>
  )
}
`,Dialog:`import { useState } from 'react'
import { SgoButton, SgoDialog } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [active, set] = useState(false)
  return (
    <>
      <SgoButton onClick={() => set(true)}>打开</SgoButton>
      <SgoDialog open={active} onOpenChange={set} title="设置">
        修改后立即生效
      </SgoDialog>
    </>
  )
}
`,Drawer:`import { useState } from 'react'
import { SgoButton, SgoDrawer } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [active, set] = useState(false)
  return (
    <>
      <SgoButton onClick={() => set(true)}>打开</SgoButton>
      <SgoDrawer open={active} onOpenChange={set} title="设置">
        修改后立即生效
      </SgoDrawer>
    </>
  )
}
`,ImagePreview:`import { useState } from 'react'
import { SgoButton, SgoImagePreview } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [active, set] = useState(false)
  return (
    <>
      <SgoButton onClick={() => set(true)}>打开</SgoButton>
      <SgoImagePreview
        open={active}
        onOpenChange={set}
        images={[
          'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22220%22%3E%3Crect%20width%3D%22300%22%20height%3D%22220%22%20fill%3D%22%23d96538%22%2F%3E%3Ccircle%20cx%3D%22170%22%20cy%3D%22100%22%20r%3D%2280%22%20fill%3D%22peachpuff%22%2F%3E%3C%2Fsvg%3E',
        ]}
      />
    </>
  )
}
`,Message:`import { SgoButton, useFeedback } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const { holder, message, clear } = useFeedback(3)
  return (
    <div>
      {holder}
      <SgoButton onClick={() => message({ type: 'success', content: '已保存' })}>保存</SgoButton>
      <SgoButton type="text" onClick={clear}>全部关闭</SgoButton>
    </div>
  )
}
`,Notification:`import { useState } from 'react'
import { SgoButton, SgoNotification } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <SgoButton onClick={() => setOpen(true)}>查看通知</SgoButton>
      <SgoNotification open={open} onOpenChange={setOpen} title="导出完成">
        文件已准备好
      </SgoNotification>
    </div>
  )
}
`,MessageBox:`import { useState } from 'react'
import { SgoButton, SgoMessageBox } from 'sgo-ui-react'
import 'sgo-ui-react/style.css'

export default function App() {
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)
  return (
    <div>
      <SgoButton onClick={() => setOpen(true)}>移除</SgoButton>
      <SgoMessageBox open={open} onOpenChange={setOpen} title="确认移除" onConfirm={() => setDone(true)}>
        移除后将无法恢复。
      </SgoMessageBox>
      {done && <output>已移除</output>}
    </div>
  )
}
`};export{e as default};