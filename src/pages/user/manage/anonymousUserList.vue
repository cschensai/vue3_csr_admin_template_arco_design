<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { TableColumnData } from '@arco-design/web-vue/es/table/interface'
import { DEFAULT_SORTABLE_CONFIG } from '~/config/constant'
import { getAnonymousUserList } from '~/api/crm'
import { getShowPrice } from '~/utils/util'

const { t } = useI18n()

const columns = ref<TableColumnData[]>([
  {
    title: t('common.store'),
    dataIndex: 'storeName',
  },
  {
    title: t('common.email'),
    dataIndex: 'email',
  },
  {
    title: t('anonymousUserList.allOrderQuantity'),
    dataIndex: 'numberOfOrders',
    sortable: DEFAULT_SORTABLE_CONFIG,
  },
  {
    title: t('anonymousUserList.allConsumptionAmount'),
    dataIndex: 'totalSpent',
    sortable: DEFAULT_SORTABLE_CONFIG,
    render({ record }) {
      const { totalSpent, currency } = record
      return getShowPrice(totalSpent, currency)
    },
  },
])

const tableLoading = ref(false)

const searchParams = ref({
  storeId: undefined,
  email: undefined,
})

const tableData = ref([])

const { pagination, handlePageChange, handleSorterChange, search, handlePageSizeChange } = useTableSearch({
  searchParams,
  isSort: true,
  immediate: true,
  fetchData: async (params: any) => {
    tableLoading.value = true
    try {
      const { data } = await getAnonymousUserList(params)
      const { tableData: list, totalElements } = data?.value || {}
      tableData.value = list || []
      pagination.value.total = totalElements || 0
    }
    finally {
      tableLoading.value = false
    }
  },
})
</script>

<template>
  <div>
    <HeaderTitle />
    <AnonymousUserListSearchBox v-model="searchParams" @search="search" />
    <RichTable
      v-model:columns="columns"
      :data="tableData"
      :loading="tableLoading"
      :pagination="pagination"
      @sorter-change="handleSorterChange"
      @page-change="handlePageChange"
      @page-size-change="handlePageSizeChange"
    />
  </div>
</template>
