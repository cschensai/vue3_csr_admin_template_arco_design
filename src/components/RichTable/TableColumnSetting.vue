<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { cloneDeep } from 'lodash-es'

const props = defineProps<{
  columns: any[]
}>()

const emit = defineEmits<{
  'update:columns': [value: any[]]
}>()

const visible = ref(false)
const { t } = useI18n()

const tableColumnSettingColumns = [
  {
    title: t('common.tableColumnSetting.name'),
    dataIndex: 'title',
  },
  {
    title: t('common.tableColumnSetting.isHidden'),
    slotName: 'isHide',
    width: 160,
  },
  {
    title: t('common.tableColumnSetting.isFixed'),
    slotName: 'isFix',
    width: 300,
  },
]

const tempColumns = ref<any[]>([])

const disableFixed = computed(() =>
  tempColumns.value.reduce((count, item) => count + (item.fixed !== 'none' ? 1 : 0), 0) >= 5,
)

function handleSave() {
  // 数据还原. 因为初始化的时候 fixed  的值为 undefined,被转换为 'none',这里需要还原为 undefined
  emit('update:columns', cloneDeep(tempColumns.value.map((item) => {
    if (item.fixed === 'none') {
      delete item.fixed
    }
    if (!item.hidden) {
      delete item.hidden
    }
    return item
  })))
  visible.value = false
}

function handleCancel() {
  visible.value = false
}

function fixedChange() {
  nextTick(() => {
    tempColumns.value = handleSort(tempColumns.value)
  })
}

function handleSort(arr: any[]) {
  const tampArr = arr
  const fixLeft
    = tampArr.filter(item => item.fixed === 'left')
  const fixRight = tampArr.filter(item => item.fixed === 'right')
  const nofix = tampArr.filter(item => !item.fixed || item.fixed === 'none')
  return [...fixLeft, ...nofix, ...fixRight]
}

function tableSortChange(data: any) {
  tempColumns.value = handleSort(data)
}

function showTableColumnSetting() {
  tempColumns.value = cloneDeep(props.columns)

  // 初始化 fixed 的值为 undefined 时 转换为 'none', 因为radio  选项的值不能为 undefined
  tempColumns.value.forEach((item) => {
    if (!item.fixed) {
      item.fixed = 'none'
    }
  })
  visible.value = true
}

defineExpose({
  showTableColumnSetting,
})
</script>

<template>
  <a-modal
    v-model:visible="visible"
    width="800px"
    :title="t('common.tableColumnSetting.title')"
  >
    <div class="mb-3 text-sm text-gray-500">
      <icon-bulb />: {{ t('common.tableColumnSetting.dragTipPrefix') }} <icon-drag-dot-vertical /> {{ t('common.tableColumnSetting.dragTipSuffix') }}
    </div>
    <a-table
      :pagination="false"
      :columns="tableColumnSettingColumns"
      :data="tempColumns"
      :draggable="{ type: 'handle', width: 40 }"
      @change="tableSortChange"
    >
      <template #isHide="{ record }">
        <a-switch
          v-model:model-value="record.hidden"
          checked-color="#165DFF"
          unchecked-color="#C9CDD4"
        />
      </template>

      <template #isFix="{ record }">
        <div>
          <a-radio-group

            v-model="record.fixed"
            :disabled="disableFixed && record.fixed === 'none'"
            @change="fixedChange"
          >
            <a-radio value="none">
              {{ t('common.tableColumnSetting.none') }}
            </a-radio>
            <a-radio value="left">
              {{ t('common.tableColumnSetting.left') }}
            </a-radio>
            <a-radio value="right">
              {{ t('common.tableColumnSetting.right') }}
            </a-radio>
          </a-radio-group>
        </div>
      </template>
    </a-table>
    <template #footer>
      <a-space>
        <a-button @click="handleCancel">
          {{ t('common.cancel') }}
        </a-button>
        <a-button type="primary" @click="handleSave">
          {{ t('common.ok') }}
        </a-button>
      </a-space>
    </template>
  </a-modal>
</template>

<style scoped lang="less">
</style>
