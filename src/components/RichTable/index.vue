<script setup lang="ts">
import { computed, ref } from 'vue'
import { IconSettings } from '@arco-design/web-vue/es/icon'
import { useI18n } from 'vue-i18n'
import type { TableColumnData } from '@arco-design/web-vue/es/table/interface'
import TableColumnSetting from './TableColumnSetting.vue'
import { formatEmptyVal } from '~/utils/util'

defineOptions({
  name: 'RichTable',
  inheritAttrs: false,
})

const props = defineProps({
  showColumnSetting: { // 是否显示列设置
    type: Boolean,
    default: true,
  },
  columns: { // 列配置,除原生自带col中的各属性外，还支持col.hidden属性，用于隐藏列
    type: Array,
    default: () => [],
  },
})

const columns = defineModel<any[]>('columns', {
  required: true,
})
const { t } = useI18n()

const attrs = useAttrs()

const slots = useSlots()

// 过滤掉某些属性
const inputAttrs = computed(() => {
  const { class: _, style: __, ...rest } = attrs
  return rest
})

// 计算显示的列
const displayColumns = computed(() => {
  return columns.value.filter((col: any) => !col.hidden)
})

// 格式化空值列配置
const formatEmptyValColumn = computed(() => {
  return displayColumns.value.map((item: any) => {
    if (item.render || item.slotName) {
      return item
    }
    item.render = ({ record, column }: { record: any, column: TableColumnData }) => {
      return formatEmptyVal(record[column.dataIndex as string])
    }
    return item
  })
})

// 排除slots中的extra，rest用在table的slots中
const slotsExcludeExtra = computed(() => {
  const { extra, ...rest } = slots
  return rest
})

const tableColumnSettingRef = ref<InstanceType<typeof TableColumnSetting>>()
function handleColumnsChange(newColumns: any[]) {
  columns.value = newColumns
}
</script>

<template>
  <div class="rich-table" :class="[attrs.class]" :style="attrs.style">
    <!-- 工具栏 -->
    <div v-if="showColumnSetting || $slots.extra" class="table-toolbar mb-4 flex items-center justify-end">
      <!-- extra插槽 -->
      <slot name="extra" />
      <!-- 列设置 -->
      <template v-if="showColumnSetting">
        <div @click="tableColumnSettingRef?.showTableColumnSetting">
          <slot name="columnSetting">
            <a-button size="large">
              <template #icon>
                <IconSettings />
              </template>
              {{ t('common.table.columnSetting') }}
            </a-button>
          </slot>
        </div>
      </template>
    </div>
    <!-- 表格 -->
    <a-table
      v-bind="inputAttrs"
      :columns="formatEmptyValColumn"
      :scroll="{
        x: '100%',
      }"
    >
      <template v-for="(_, name) in slotsExcludeExtra" :key="name" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps || {}" />
      </template>
    </a-table>
    <TableColumnSetting
      ref="tableColumnSettingRef"
      :columns="columns"
      @update:columns="handleColumnsChange"
    />
  </div>
</template>
