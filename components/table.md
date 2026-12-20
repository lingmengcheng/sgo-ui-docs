# SgoTable · 0.1.0-alpha.5
按列展示、筛选和选择结构化记录。
## 公开接口
```json
{
  "props": {
    "data": {
      "type": "readonly TableRow[]",
      "required": true,
      "description": "原始数据，不会被排序操作修改。"
    },
    "childrenKey": {
      "type": "string | undefined",
      "required": false,
      "description": "子行字段名。启用后按根节点分页、排序和筛选。"
    },
    "loadChildren": {
      "type": "((row: TableRow) => Promise<readonly TableRow[]>) | undefined",
      "required": false,
      "description": "对标有 hasChildren 且未提供子行的记录按需加载。"
    },
    "spanMethod": {
      "type": "((row: TableRow, column: TableColumn, index: number) => [number, number] | undefined) | undefined",
      "required": false,
      "description": "返回当前页单元格的跨行和跨列数量。被覆盖的单元格返回零。"
    },
    "highlightCurrentRow": {
      "type": "boolean | undefined",
      "required": false,
      "description": "点击数据行或按回车时高亮该行。"
    },
    "rowClass": {
      "type": "((row: TableRow, index: number) => string) | undefined",
      "required": false,
      "description": "接收记录和全局下标，返回行类名。"
    },
    "columns": {
      "type": "readonly TableColumn[]",
      "required": true,
      "description": "按展示顺序排列的列。"
    },
    "rowKey": {
      "type": "string | ((row: TableRow) => Key) | undefined",
      "required": false,
      "description": "行唯一标识字段或取值函数，默认 id。"
    },
    "caption": {
      "type": "string | undefined",
      "required": false,
      "description": "可访问的表格名称。"
    },
    "stripe": {
      "type": "boolean | undefined",
      "required": false,
      "description": "开启斑马纹。"
    },
    "bordered": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示单元格边框。"
    },
    "showHeader": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示表头，隐藏后用户无法通过表头排序或筛选。"
    },
    "sortDirections": {
      "type": "readonly (\"ascend\" | \"descend\")[] | undefined",
      "required": false,
      "description": "排序点击顺序。重复首项作为末项时循环切换，不回到原序。"
    },
    "showSorterTooltip": {
      "type": "boolean | undefined",
      "required": false,
      "description": "提示下一次点击的排序结果。"
    },
    "rowHoverable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "鼠标经过数据行时高亮整行。"
    },
    "showIndex": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示序号。"
    },
    "selection": {
      "type": "boolean | undefined",
      "required": false,
      "description": "显示多选列。"
    },
    "selectable": {
      "type": "((row: TableRow) => boolean) | undefined",
      "required": false,
      "description": "判断行是否可选。"
    },
    "pagination": {
      "type": "boolean | undefined",
      "required": false,
      "description": "启用内置分页。"
    },
    "remote": {
      "type": "boolean | undefined",
      "required": false,
      "description": "服务端模式仅发送操作结果，不再处理本页数据。"
    },
    "total": {
      "type": "number | undefined",
      "required": false,
      "description": "服务端总条数。"
    },
    "maxHeight": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "表格滚动区域最大高度，数字按像素处理。"
    },
    "virtual": {
      "type": "boolean | undefined",
      "required": false,
      "description": "固定行高虚拟滚动，合并单元格或展开详情时自动使用完整表格。"
    },
    "rowHeight": {
      "type": "number | undefined",
      "required": false,
      "description": "虚拟行高，单位 px，默认 48，最低 36。"
    },
    "minWidth": {
      "type": "SgoCssLength | undefined",
      "required": false,
      "description": "表格最小宽度，超出后横向滚动。"
    },
    "loading": {
      "type": "boolean | undefined",
      "required": false,
      "description": "加载中保留表头。"
    },
    "size": {
      "type": "SgoSize | undefined",
      "required": false,
      "description": "表格控件尺寸。"
    },
    "selectedKeys": {
      "type": "Key[] | undefined",
      "required": false,
      "description": "跨页保留的选中行键。"
    },
    "expandedKeys": {
      "type": "Key[] | undefined",
      "required": false,
      "description": "展开行键。"
    },
    "sort": {
      "type": "TableSort | null | undefined",
      "required": false,
      "description": "排序状态，空值恢复原始顺序。"
    },
    "filters": {
      "type": "Record<string, string> | undefined",
      "required": false,
      "description": "按列维护的筛选值。"
    },
    "page": {
      "type": "number | undefined",
      "required": false,
      "description": "当前页，从一开始。"
    },
    "pageSize": {
      "type": "number | undefined",
      "required": false,
      "description": "每页条数。"
    },
    "currentKey": {
      "type": "Key | null | undefined",
      "required": false,
      "description": "当前高亮行的键，与多选状态独立。"
    },
    "treeKeys": {
      "type": "Key[] | undefined",
      "required": false,
      "description": "已展开的树节点键，独立于详情行。"
    }
  },
  "events": [
    "cell-click",
    "load-error",
    "row-click",
    "row-dblclick",
    "update:currentKey",
    "update:expandedKeys",
    "update:filters",
    "update:page",
    "update:pageSize",
    "update:selectedKeys",
    "update:sort",
    "update:treeKeys"
  ],
  "slots": [
    "loading",
    "empty",
    "expand",
    "summary"
  ],
  "members": [
    "clearSelection",
    "reset"
  ]
}
```
## 模板结构
优先通过公开属性和插槽定制。静态类名仅供定位，条件节点、子组件和浮层以运行时为准。
```json
[
  {
    "tag": "div",
    "class": "sgo-table",
    "bindings": {
      "aria-busy": "loading"
    },
    "children": [
      {
        "tag": "div",
        "class": "viewport sgo-scroll-area",
        "children": [
          {
            "tag": "table",
            "bindings": {
              "aria-rowcount": "virtualized ? rows.length + headerCount + Number(!!slots.summary) : undefined",
              "aria-label": "caption"
            },
            "children": [
              {
                "tag": "thead",
                "condition": "showHeader",
                "conditional": true,
                "children": [
                  {
                    "tag": "tr",
                    "class": "groups",
                    "condition": "groups.length",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "th",
                        "condition": "span > columns.length",
                        "conditional": true
                      },
                      {
                        "tag": "th"
                      }
                    ]
                  },
                  {
                    "tag": "tr",
                    "children": [
                      {
                        "tag": "th",
                        "class": "compact",
                        "condition": "selection",
                        "conditional": true,
                        "children": [
                          {
                            "tag": "SgoCheckbox",
                            "bindings": {
                              "aria-label": "words.all",
                              "disabled": "loading || !available.length"
                            }
                          }
                        ]
                      },
                      {
                        "tag": "th",
                        "class": "compact",
                        "bindings": {
                          "aria-label": "words.expand"
                        },
                        "condition": "slots.expand",
                        "conditional": true
                      },
                      {
                        "tag": "th",
                        "class": "compact",
                        "condition": "showIndex",
                        "conditional": true
                      },
                      {
                        "tag": "th",
                        "bindings": {
                          "aria-sort": "\n                sort?.prop === c.prop ? (sort.order === 'asc' ? 'ascending' : 'descending') : undefined\n              "
                        },
                        "children": [
                          {
                            "tag": "SgoTooltip",
                            "bindings": {
                              "disabled": "!showSorterTooltip"
                            },
                            "condition": "c.sortable",
                            "conditional": true,
                            "children": [
                              {
                                "tag": "button",
                                "class": "sort",
                                "children": [
                                  {
                                    "tag": "slot"
                                  },
                                  {
                                    "tag": "span",
                                    "class": "directions",
                                    "aria-hidden": "true",
                                    "children": [
                                      {
                                        "tag": "Triangle",
                                        "class": "asc"
                                      },
                                      {
                                        "tag": "Triangle",
                                        "class": "desc"
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "tag": "slot",
                            "conditional": true
                          },
                          {
                            "tag": "SgoDropdown",
                            "class": "filter",
                            "condition": "c.filters",
                            "conditional": true
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "tbody",
                "children": [
                  {
                    "tag": "tr",
                    "class": "spacer",
                    "aria-hidden": "true",
                    "condition": "start",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "td"
                      }
                    ]
                  },
                  {
                    "tag": "tr",
                    "condition": "!rows.length",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "td",
                        "class": "empty",
                        "children": [
                          {
                            "tag": "div",
                            "class": "table-state",
                            "children": [
                              {
                                "tag": "slot",
                                "name": "loading",
                                "condition": "loading",
                                "conditional": true,
                                "children": [
                                  {
                                    "tag": "SgoLoading"
                                  }
                                ]
                              },
                              {
                                "tag": "slot",
                                "name": "empty",
                                "conditional": true,
                                "children": [
                                  {
                                    "tag": "SgoEmpty"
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
                    "tag": "template",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "tr",
                        "class": "record",
                        "bindings": {
                          "aria-rowindex": "virtualized ? i + headerCount + 1 : undefined",
                          "tabindex": "highlightCurrentRow ? 0 : undefined",
                          "aria-current": "highlightCurrentRow && current === key(row) ? 'true' : undefined"
                        },
                        "children": [
                          {
                            "tag": "td",
                            "class": "compact",
                            "condition": "selection",
                            "conditional": true,
                            "children": [
                              {
                                "tag": "SgoCheckbox",
                                "bindings": {
                                  "aria-label": "words.select + ' ' + key(row)",
                                  "disabled": "!can(row)"
                                }
                              }
                            ]
                          },
                          {
                            "tag": "td",
                            "class": "compact",
                            "condition": "slots.expand",
                            "conditional": true,
                            "children": [
                              {
                                "tag": "button",
                                "bindings": {
                                  "aria-label": "words.expand + ' ' + key(row)",
                                  "aria-expanded": "expanded.includes(key(row))"
                                },
                                "children": [
                                  {
                                    "tag": "component",
                                    "is": "expanded.includes(key(row)) ? ChevronDown : ChevronRight"
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "tag": "td",
                            "class": "compact",
                            "condition": "showIndex",
                            "conditional": true
                          },
                          {
                            "tag": "td",
                            "children": [
                              {
                                "tag": "span",
                                "class": "indent",
                                "condition": "childrenKey && j === 0",
                                "conditional": true,
                                "children": [
                                  {
                                    "tag": "button",
                                    "bindings": {
                                      "aria-label": "words.expand + ' ' + key(row)",
                                      "aria-expanded": "records[i].open",
                                      "disabled": "busy.has(key(row))"
                                    },
                                    "condition": "records[i].branch",
                                    "conditional": true,
                                    "children": [
                                      {
                                        "tag": "SgoLoading",
                                        "condition": "busy.has(key(row))",
                                        "conditional": true
                                      },
                                      {
                                        "tag": "component",
                                        "is": "records[i].open ? ChevronDown : ChevronRight",
                                        "conditional": true
                                      }
                                    ]
                                  }
                                ]
                              },
                              {
                                "tag": "slot",
                                "children": [
                                  {
                                    "tag": "SgoTooltip",
                                    "condition": "c.ellipsis",
                                    "conditional": true,
                                    "children": [
                                      {
                                        "tag": "span",
                                        "class": "truncate"
                                      }
                                    ]
                                  },
                                  {
                                    "tag": "template",
                                    "conditional": true
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "tag": "tr",
                        "condition": "slots.expand && expanded.includes(key(row))",
                        "conditional": true,
                        "children": [
                          {
                            "tag": "td",
                            "children": [
                              {
                                "tag": "slot",
                                "name": "expand"
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "tag": "tr",
                    "class": "spacer",
                    "aria-hidden": "true",
                    "condition": "end < rows.length",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "td"
                      }
                    ]
                  }
                ]
              },
              {
                "tag": "tfoot",
                "condition": "slots.summary && !loading",
                "conditional": true,
                "children": [
                  {
                    "tag": "tr",
                    "children": [
                      {
                        "tag": "td",
                        "children": [
                          {
                            "tag": "slot",
                            "name": "summary"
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
        "class": "refreshing",
        "role": "status",
        "condition": "loading && rows.length",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "loading",
            "children": [
              {
                "tag": "SgoLoading"
              }
            ]
          }
        ]
      },
      {
        "tag": "SgoPagination",
        "bindings": {
          "disabled": "loading"
        },
        "condition": "pagination",
        "conditional": true
      }
    ]
  }
]
```
## table/Basic
```vue
<script setup lang="ts">
import { SgoTable, type TableColumn } from 'sgo-ui'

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
</script>
<template><SgoTable caption="团队任务" :data="rows" :columns="columns"></SgoTable></template>
```
## table/Current
```vue
<script setup lang="ts">
import { SgoTable, type TableColumn } from 'sgo-ui'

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
</script>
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
```
## table/Detail
```vue
<script setup lang="ts">
import { SgoTable, type TableColumn, SgoTag } from 'sgo-ui'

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
</script>
<template>
  <SgoTable caption="团队任务" :data="rows" :columns="columns">
    <template #cell-team="{ value }">
      <SgoTag status="primary">{{ value }}</SgoTag>
    </template>
    <template #expand="{ row }">{{ row.name }} · {{ row.team }}维护，共 {{ row.count }} 项任务</template>
    <template #summary>任务合计 {{ rows.reduce((sum, row) => sum + row.count, 0) }} 项</template>
  </SgoTable>
</template>
```
## table/Fixed
```vue
<script setup lang="ts">
import { SgoTable, type TableColumn } from 'sgo-ui'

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
</script>
<template>
  <SgoTable
    caption="团队任务"
    :data="rows"
    :columns="columns"
    min-width="54rem"
    max-height="10rem"
  ></SgoTable>
</template>
```
## table/Merge
```vue
<script setup lang="ts">
import { SgoTable, type TableColumn } from 'sgo-ui'
const columns: TableColumn[] = [
  { label: '团队', prop: 'team', group: '成员信息' },
  { label: '姓名', prop: 'name', group: '成员信息' },
  { label: '上午', prop: 'am', group: '排班' },
  { label: '下午', prop: 'pm', group: '排班' },
]
const rows = [
  { id: 1, team: '设计组', name: '林溪', am: '评审', pm: '走查' },
  { id: 2, team: '设计组', name: '王宁', am: '全天调休', pm: '' },
  { id: 3, team: '研发组', name: '陈晨', am: '开发', pm: '联调' },
]
function merge(row: Record<string, unknown>, column: TableColumn): [number, number] | undefined {
  if (column.prop === 'team' && row.team === '设计组') return row.id === 1 ? [2, 1] : [0, 0]
  if (row.id === 2 && column.group === '排班') return column.prop === 'am' ? [1, 2] : [0, 0]
}
</script>
<template>
  <SgoTable
    :columns="columns"
    :data="rows"
    :span-method="merge"
    bordered
    caption="团队排班"
    min-width="32rem"
  />
</template>
```
## table/Projects
```vue
<script setup lang="ts">
import { SgoTable, SgoButton, SgoInput, type TableColumn } from 'sgo-ui'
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
const teams = ['设计组', '研发组']
const rows = [
  '设计规范',
  '组件测试',
  '图标整理',
  '搜索优化',
  '设计评审',
  '表单校验',
  '交互走查',
  '移动端适配',
].map((name, id) => ({ name, id, team: teams[id % 2], count: ((id * 7) % 15) + 1 }))
const matches = computed(() => rows.filter((r) => r.name.includes(keyword.value.trim())))
const selected = computed(() => rows.filter(row => keys.value.includes(row.id)).map(row => row.name))
watch(keyword, () => {
  page.value = 1
})
const columns: TableColumn[] = [
  { prop: 'name', label: '项目' },
  { prop: 'team', label: '团队', filters: teams.map((value) => ({ label: value, value })) },
  { prop: 'count', label: '任务数', sortable: true, align: 'right' },
]
</script>
<template>
  <SgoInput v-model="keyword" clearable placeholder="搜索项目" aria-label="搜索项目" />
  <SgoButton :disabled="!keyword && !filters.team" @click="resetFilters">重置筛选</SgoButton>
  <div v-if="keys.length" class="selection">
    <output>已选 {{ keys.length }} 项 · {{ selected.join('、') }}</output>
    <SgoButton variant="text" color="primary" @click="keys = []">清除选择</SgoButton>
  </div>
  <SgoTable
    :data="matches"
    :columns="columns"
    selection
    :selectable="row => row.id !== 7"
    v-model:filters="filters"
    v-model:selected-keys="keys"
    pagination
    v-model:page="page"
    :page-size="3"
    min-width="30rem"
    caption="项目清单"
  >
    <template #empty>没有符合条件的项目</template>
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
```
## table/Sizes
```vue
<script setup lang="ts">
import { SgoTable, type TableColumn, SgoRadioGroup, SgoRadio, type SgoSize } from 'sgo-ui'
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
</script>
<template>
  <SgoRadioGroup v-model="size" variant="button" button-style="solid" size="medium" aria-label="表格尺寸">
      <SgoRadio v-for="(text, key) in sizes" :key="String(key)" :value="key">{{ text }}</SgoRadio>
    </SgoRadioGroup>
  <SgoTable caption="团队任务" :data="rows" :columns="columns" :size="size"></SgoTable>
</template>
```
## table/Sort
```vue
<script setup lang="ts">
import { SgoTable, type TableColumn } from 'sgo-ui'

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
</script>
<template><SgoTable caption="团队任务" :data="rows" :columns="columns"></SgoTable></template>
```
## table/States
```vue
<script setup lang="ts">
import { SgoLoading, SgoTable, type TableColumn, SgoSwitch } from 'sgo-ui'
import { ref } from 'vue'
const busy = ref(false)
const populated = ref(false)
const rows = [{id:1,name:'设计规范',team:'设计组',count:18},{id:2,name:'移动端适配',team:'前端组',count:9}]

const columns: TableColumn[] = [
  { prop: 'name', label: '项目' },
  { prop: 'team', label: '团队' },
  { prop: 'count', label: '任务数', align: 'right' },
]
</script>
<template>
  <SgoSwitch v-model="populated">保留上次结果</SgoSwitch>
  <SgoSwitch v-model="busy">加载中</SgoSwitch>
  <SgoTable caption="团队任务" :data="populated ? rows : []" :columns="columns" :loading="busy" min-width="30rem">
    <template #loading><SgoLoading text="正在读取团队任务" /></template>
  </SgoTable>
</template>
```
## table/Style
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoSwitch, SgoTable, type TableColumn } from 'sgo-ui'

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
</script>
<template>
  <SgoSwitch v-model="header">表头</SgoSwitch>
  <SgoSwitch v-model="hover">悬停高亮</SgoSwitch>
  <SgoTable :show-header="header" :row-hoverable="hover" caption="团队任务" :data="rows" :columns="columns" stripe bordered show-index></SgoTable>
</template>
```
## table/Tree
```vue
<script setup lang="ts">
import {ref} from 'vue'
const open=ref([1])
import { SgoTable } from 'sgo-ui'
const rows=[{id:1,name:'产品中心',children:[{id:3,name:'设计组'}]},{id:2,name:'研发中心',hasChildren:true}]
async function load(){
 await new Promise(resolve=>setTimeout(resolve,500))
 return [{id:4,name:'前端组'},{id:5,name:'测试组'}]
}
</script>
<template>
<SgoTable :data="rows" children-key="children" :load-children="load" v-model:tree-keys="open" :columns="[{prop:'name',label:'部门'},{prop:'id',label:'编号',align:'right'}]"/>
</template>
```
## table/Windowed
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SgoTable, type TableColumn } from 'sgo-ui'
const selected = ref<(string | number)[]>([])
const rows = Array.from({length:10000}, (_, i) => ({
  id: i + 1, code: 'PO-' + String(i + 1).padStart(5, '0'), count: (i * 31) % 97 + 1,
}))
const columns: TableColumn[] = [
  { prop:'code', label:'采购单号', sortable:true },
  { prop:'count', label:'件数', align:'right', sortable:true },
]
</script>
<template>
  <SgoTable v-model:selected-keys="selected" virtual :row-height="40" :max-height="280" :min-width="320"
    caption="采购明细" selection :data="rows" :columns="columns" />
  <output>共 {{ rows.length }} 单，已选 {{ selected.length }} 单</output>
</template>
```
