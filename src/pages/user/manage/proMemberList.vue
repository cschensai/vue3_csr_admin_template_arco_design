<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { DEFAULT_SORTABLE_CONFIG } from '~/config/constant'
import { getUserStatusColor, getUserStatusLabel } from '~/utils/crm'
import { useTableSearch } from '~/hooks/useTableSearch'
import { getProAccountPageList } from '~/api/crm'
import { getShowPrice } from '~/utils/util'

const { t } = useI18n()
const searchParams = ref({
  storeId: undefined,
  level: undefined,
  userId: undefined,
  email: undefined,
  status: undefined,
  firstName: undefined,
  lastName: undefined,
  // 注册时间
  registerAtFrom: undefined,
  registerAtTo: undefined,
  // shopify 注册时间
  createAtFrom: undefined,
  createAtTo: undefined,
})
const proMemberDetailDrawerRef = ref()

function handleViewDetail(record: any) {
  proMemberDetailDrawerRef.value?.showDrawer(record.id)
}

const columns = ref<any[]>([
  {
    title: t('common.userId'),
    dataIndex: 'userId',
    fixed: 'left',
    width: 200,
    sortable: DEFAULT_SORTABLE_CONFIG,
  },
  {
    title: t('common.firstname'),
    dataIndex: 'firstName',
    width: 150,
  },
  {
    title: t('common.lastname'),
    dataIndex: 'lastName',
    width: 150,
  },
  {
    title: t('common.email'),
    dataIndex: 'email',
    width: 250,
  },
  {
    title: t('common.store'),
    dataIndex: 'storeName',
    width: 150,
  },
  {
    title: t('common.proLevel'),
    dataIndex: 'level',
    slotName: 'proLevel',
    width: 150,
  },
  {
    title: t('proMemberList.columns.totalAmountYear'),
    dataIndex: 'revenue',
    render({ record }) {
      const { revenue, primaryCurrency } = record
      return getShowPrice(revenue, primaryCurrency)
    },
    width: 200,
    sortable: DEFAULT_SORTABLE_CONFIG,
  },
  {
    title: t('proMemberList.columns.totalAmountHistory'),
    dataIndex: 'lifetimeSpending',
    render({ record }) {
      const { lifetimeSpending, primaryCurrency } = record
      return getShowPrice(lifetimeSpending, primaryCurrency)
    },
    width: 200,
    sortable: DEFAULT_SORTABLE_CONFIG,
  },
  {
    title: t('proMemberList.columns.type'),
    dataIndex: 'purpose',
    width: 200,
  },
  {
    title: t('proMemberList.columns.businessType'),
    dataIndex: 'businessTrade',
    width: 200,
  },
  {
    title: t('common.createdTime'),
    dataIndex: 'registerAt',
    width: 180,
  },
  {
    title: t('common.shopifyCreatedTime'),
    dataIndex: 'createdAt',
    width: 180,
  },
  {
    title: t('common.userStatus'),
    dataIndex: 'status',
    width: 120,
    slotName: 'userStatus',
  },
  {
    title: t('common.action'),
    dataIndex: 'action',
    slotName: 'action',
    fixed: 'right',
    width: 150,
  },
])
const tableData = ref<any[]>([])
const tableLoading = ref(false)
const { pagination, handlePageChange, handleSorterChange, search, handlePageSizeChange } = useTableSearch({
  searchParams,
  isSort: true,
  immediate: true,
  fetchData: async (params: any) => {
    tableLoading.value = true
    try {
      const { data } = await getProAccountPageList(params)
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
const exportLoading = ref(false)
function handleExport() {
  exportLoading.value = true
  try {
    console.log(columns.value)
  }
  catch (error) {
    console.error(error)
  }
  finally {
    exportLoading.value = false
  }
}
</script>

<template>
  <div>
    <HeaderTitle />
    <ProMemberSearchBox v-model="searchParams" :search-loading="tableLoading" :export-loading="exportLoading" @search="search" @export="handleExport" />
    <RichTable
      v-model:columns="columns"
      :data="tableData"
      :pagination="pagination"
      :loading="tableLoading"
      @sorter-change="handleSorterChange"
      @page-change="handlePageChange"
      @page-size-change="handlePageSizeChange"
    >
      <template #proLevel="{ record }">
        <div class="common-pro-member">
          {{ record.level }}
        </div>
      </template>
      <template #userStatus="{ record }">
        <a-tag :color="getUserStatusColor(record.status)">
          {{ $t(getUserStatusLabel(record.status)) }}
        </a-tag>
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
