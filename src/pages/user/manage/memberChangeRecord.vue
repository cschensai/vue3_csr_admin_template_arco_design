<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { DEFAULT_SORTABLE_CONFIG } from '~/config/constant'
import { useTableSearch } from '~/hooks/useTableSearch'
import { getConvertedProAccountList } from '~/api/crm'
import { getShowPrice } from '~/utils/util'

const { t } = useI18n()
const searchParams = ref({
  storeId: undefined,
  userId: undefined,
  email: undefined,
  convertedAtFrom: undefined,
  convertedAtTo: undefined,
})
const proMemberDetailDrawerRef = ref()
const columns = ref<any[]>([
  {
    title: t('common.userId'),
    dataIndex: 'userId',
    fixed: 'left',
    width: 200,
    sortable: DEFAULT_SORTABLE_CONFIG,
  },
  {
    title: t('common.email'),
    dataIndex: 'email',
    width: 250,
  },
  {
    title: t('memberChangeRecord.switchTime'),
    dataIndex: 'convertedAt',
    width: 180,
  },
  {
    title: t('memberChangeRecord.originalPoints'),
    dataIndex: 'pointBalance',
    width: 150,
  },
  {
    title: t('memberChangeRecord.totalConsumptionAmount'),
    dataIndex: 'gradingAmount',
    render({ record }) {
      const { gradingAmount, primaryCurrency } = record
      return getShowPrice(gradingAmount, primaryCurrency)
    },
    width: 200,
  },
  {
    title: t('memberChangeRecord.oldProLevel'),
    dataIndex: 'pointLevel',
    width: 150,
    slotName: 'pointLevel',
  },
  {
    title: t('memberChangeRecord.newProLevel'),
    dataIndex: 'proLevel',
    slotName: 'proLevel',
    width: 150,
  },
  {
    title: t('memberChangeRecord.store'),
    dataIndex: 'storeName',
    width: 150,
  },
  {
    title: t('common.action'),
    dataIndex: 'action',
    slotName: 'action',
    width: 150,
    fixed: 'right',
  },
])
const tableData = ref<any[]>([])
const tableLoading = ref(false)
const { pagination, handlePageChange, handleSorterChange, search, handlePageSizeChange } = useTableSearch({
  searchParams,
  isSort: true,
  immediate: true,
  fetchData: async (params) => {
    tableLoading.value = true
    try {
      const { data } = await getConvertedProAccountList(params)
      const { tableData: list, totalElements } = data?.value || {}
      tableData.value = list || []
      pagination.value.total = totalElements || 0
    }
    catch (error) {
      console.error(error)
    }
    finally {
      tableLoading.value = false
    }
  },
})
function handleViewDetail(record: any) {
  proMemberDetailDrawerRef.value?.showDrawer(record.toAccountId)
}
</script>

<template>
  <div>
    <HeaderTitle />
    <MemberChangeRecordSearchBox v-model="searchParams" :search-loading="tableLoading" @search="search" />
    <RichTable
      v-model:columns="columns"
      :data="tableData"
      :pagination="pagination"
      :loading="tableLoading"
      @sorter-change="handleSorterChange"
      @page-change="handlePageChange"
      @page-size-change="handlePageSizeChange"
    >
      <template #pointLevel="{ record }">
        <div class="common-point-member">
          {{ record.pointLevel }}
        </div>
      </template>
      <template #proLevel="{ record }">
        <div class="common-pro-member">
          {{ record.proLevel }}
        </div>
      </template>
      <template #action="{ record }">
        <a-button type="text" size="small" @click="handleViewDetail(record)">
          {{ $t('common.viewDetail') }}
        </a-button>
      </template>
    </RichTable>
    <ProMemberDetailDrawer ref="proMemberDetailDrawerRef" />
  </div>
</template>
