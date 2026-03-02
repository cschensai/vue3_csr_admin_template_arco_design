<script setup lang="ts">
import DetailItem from '~/components/DetailItem/index.vue'
import { isEmptyVal } from '~/utils/util'

export interface DetailRowItem {
  /** 列宽度，对应 a-col 的 span */
  span: number
  /** 标签文本 */
  label: string
  /** 值（当没有 slotName 时使用） */
  value?: string | number
  /** 插槽名称（如果提供，则使用插槽内容，忽略 value） */
  slotName?: string
  /** 是否显示该项（用于条件渲染） */
  show?: boolean
}

interface Props {
  /** 详情项配置数组 */
  items: DetailRowItem[]
  /** Row 的 gutter，默认 12 */
  gutter?: number | [number, number]
  /** Row 的自定义类名 */
  rowClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  gutter: 12,
  rowClass: '',
})

// 逻辑：show 为 undefined 或 true 时显示，show 为 false 时不显示
const visibleItems = computed(() => props.items.filter(item => item.show !== false))
</script>

<template>
  <a-row :gutter="gutter" :class="rowClass">
    <a-col v-for="(item, index) in visibleItems" :key="`${item.label}-${index}`" :span="item.span">
      <DetailItem :label="item.label" :value="item.value">
        <!-- 有slot并且item.value不为空 -->
        <template v-if="item.slotName && !isEmptyVal(item.value)">
          <slot :name="item.slotName" />
        </template>
      </DetailItem>
    </a-col>
  </a-row>
</template>
