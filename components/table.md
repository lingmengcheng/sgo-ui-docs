# SgoTable · 0.1.0-alpha.5
按列展示、筛选和选择结构化记录。
## 公开接口
```json
{
  "props": {
    "reorderable": {
      "type": "boolean | undefined",
      "required": false,
      "description": "允许同一固定侧、同一分组的相邻列通过拖拽或方向键调整顺序。"
    },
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
      "type": "Loading | undefined",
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
      "type": "Record<string, string | string[]> | undefined",
      "required": false,
      "description": "按列维护的筛选值。"
    },
    "columnOrder": {
      "type": "string[] | undefined",
      "required": false,
      "description": "按列字段保存顺序，固定侧和分组边界保持不变。"
    },
    "columnWidths": {
      "type": "Record<string, number> | undefined",
      "required": false,
      "description": "拖拽列宽，按列字段保存像素值。清空对象恢复列定义。"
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
    "update:columnOrder",
    "update:columnWidths",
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
    "cell-*",
    "empty",
    "expand",
    "filter-*",
    "header-*",
    "loading",
    "loadingIcon",
    "summary"
  ],
  "slotPatterns": {
    "header-*": {
      "scope": [
        "column"
      ],
      "example": "header-amount"
    },
    "filter-*": {
      "scope": [
        "value",
        "apply"
      ],
      "example": "filter-state"
    },
    "cell-*": {
      "scope": [
        "row",
        "column",
        "value",
        "index"
      ],
      "example": "cell-amount"
    }
  },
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
      "aria-busy": "isLoading"
    },
    "children": [
      {
        "tag": "div",
        "class": "viewport sgo-scroll-area",
        "bindings": {
          "tabindex": "scrollable ? 0 : undefined",
          "role": "scrollable && caption ? 'region' : undefined",
          "aria-label": "scrollable ? caption : undefined"
        },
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
                              "disabled": "isLoading || !available.length"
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
                            "tag": "button",
                            "class": "reorder",
                            "bindings": {
                              "aria-label": "(words.move ?? zhCN.table!.move)+' '+c.label"
                            },
                            "condition": "reorderable && !c.fixed",
                            "conditional": true
                          },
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
                            "tag": "span",
                            "class": "custom-filter",
                            "condition": "slots['filter-'+c.prop]",
                            "conditional": true,
                            "children": [
                              {
                                "tag": "slot"
                              }
                            ]
                          },
                          {
                            "tag": "span",
                            "class": "multi-filter",
                            "condition": "c.filters && c.filterMultiple",
                            "conditional": true,
                            "children": [
                              {
                                "tag": "SgoSelect",
                                "bindings": {
                                  "aria-label": "words.filter+c.label"
                                }
                              }
                            ]
                          },
                          {
                            "tag": "SgoDropdown",
                            "class": "filter",
                            "condition": "c.filters",
                            "conditional": true
                          },
                          {
                            "tag": "span",
                            "class": "resize",
                            "role": "separator",
                            "tabindex": "0",
                            "aria-orientation": "vertical",
                            "bindings": {
                              "aria-label": "(words.resize ?? zhCN.table!.resize)+' '+c.label",
                              "aria-valuemin": "minimum(c)",
                              "aria-valuenow": "Math.round(widths[i] || columnWidths[c.prop] || minimum(c))"
                            },
                            "condition": "c.resizable",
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
                                "tag": "QueryState",
                                "condition": "showLoading",
                                "conditional": true,
                                "children": [
                                  {
                                    "tag": "template",
                                    "condition": "$slots.loading",
                                    "conditional": true,
                                    "children": [
                                      {
                                        "tag": "slot",
                                        "name": "loading"
                                      }
                                    ]
                                  },
                                  {
                                    "tag": "template",
                                    "condition": "$slots.loadingIcon",
                                    "conditional": true,
                                    "children": [
                                      {
                                        "tag": "slot",
                                        "name": "loadingIcon"
                                      }
                                    ]
                                  }
                                ]
                              },
                              {
                                "tag": "slot",
                                "name": "empty",
                                "condition": "!isLoading",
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
                                        "conditional": true,
                                        "children": [
                                          {
                                            "tag": "template",
                                            "condition": "$slots.loadingIcon",
                                            "conditional": true,
                                            "children": [
                                              {
                                                "tag": "slot",
                                                "name": "loadingIcon"
                                              }
                                            ]
                                          }
                                        ]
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
        "condition": "showLoading && rows.length",
        "conditional": true,
        "children": [
          {
            "tag": "slot",
            "name": "loading",
            "children": [
              {
                "tag": "SgoLoading",
                "children": [
                  {
                    "tag": "template",
                    "condition": "$slots.loadingIcon",
                    "conditional": true,
                    "children": [
                      {
                        "tag": "slot",
                        "name": "loadingIcon"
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
        "tag": "SgoPagination",
        "bindings": {
          "disabled": "isLoading"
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
</script>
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
```
## table/Orders
```vue
<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue'
import { SgoTable, SgoInput, SgoButton, SgoSwitch, SgoConfigProvider, type TableColumn } from 'sgo-ui'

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
  if (!/^\d+$/.test(viewers.value) || !Number.isSafeInteger(Number(viewers.value))) {
    error.value = '数量须为非负安全整数'
    return
  }
  const session = sessions.value.find(item => item.id === editing.value)
  if (session) Object.assign(session,{host:value,viewers:Number(viewers.value)})
  editing.value = ''
}
</script>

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
</script>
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
  id: i + 1, code: 'ROW-' + String(i + 1).padStart(5, '0'), count: (i * 31) % 97 + 1,
}))
const columns: TableColumn[] = [
  { prop:'code', label:'记录编号', sortable:true },
  { prop:'count', label:'数量', align:'right', sortable:true },
]
</script>
<template>
  <SgoTable v-model:selected-keys="selected" virtual :row-height="40" :max-height="280" :min-width="320"
    caption="历史项目记录" selection :data="rows" :columns="columns" />
  <output>共 {{ rows.length }} 场，已选 {{ selected.length }} 场</output>
</template>
```
