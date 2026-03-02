<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { TableColumnData } from '@arco-design/web-vue/es/table/interface'
import { Message } from '@arco-design/web-vue'
import { DEFAULT_SORTABLE_CONFIG } from '~/config/constant'
import { getNormalMemberList } from '~/api/crm'
import { getUserStatusColor, getUserStatusLabel } from '~/utils/crm'
import { getShowPrice, isEmptyVal } from '~/utils/util'
import { AUTH_CODE } from '~/config/auth_code'

const { t } = useI18n()

const columns = ref<TableColumnData[]>([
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
    title: t('normalMemberList.deviceType'),
    dataIndex: 'deviceType',
    width: 150,
  },
  {
    title: t('common.store'),
    dataIndex: 'storeName',
    width: 150,
  },
  {
    title: t('normalMemberList.memberLevel'),
    slotName: 'memberLevel',
    dataIndex: 'memberLevel',
    width: 150,
  },
  {
    title: t('normalMemberList.availablePoints'),
    dataIndex: 'availablePoints',
    width: 150,
    sortable: DEFAULT_SORTABLE_CONFIG,
  },
  {
    title: t('normalMemberList.usedPoints'),
    dataIndex: 'usedPoints',
    width: 150,
    sortable: DEFAULT_SORTABLE_CONFIG,
  },
  {
    title: t('normalMemberList.expiredPoints'),
    dataIndex: 'expiredPoints',
    width: 150,
    sortable: DEFAULT_SORTABLE_CONFIG,
  },
  {
    title: t('normalMemberList.allPoints'),
    dataIndex: 'lifetimePoints',
    width: 150,
    sortable: DEFAULT_SORTABLE_CONFIG,
  },
  {
    title: t('normalMemberList.orderCount'),
    dataIndex: 'totalOrderCount',
    width: 150,
    sortable: DEFAULT_SORTABLE_CONFIG,
  },
  {
    title: t('normalMemberList.consumptionAmount'),
    dataIndex: 'totalOrderAmount',
    width: 200,
    sortable: DEFAULT_SORTABLE_CONFIG,
    render({ record }) {
      const { totalOrderAmount, currency } = record
      return getShowPrice(totalOrderAmount, currency)
    },
  },
  {
    title: t('common.createdTime'),
    dataIndex: 'registerTime',
    width: 200,
  },
  {
    title: t('common.shopifyCreatedTime'),
    dataIndex: 'createdTime',
    width: 200,
  },
  {
    title: t('common.userStatus'),
    slotName: 'userStatus',
    dataIndex: 'userStatus',
    width: 150,
  },
  {
    title: t('common.action'),
    slotName: 'action',
    fixed: 'right',
    dataIndex: 'action',
    width: 150,
  },
])

const searchParams = ref({
  storeId: undefined,
  level: undefined,
  userId: undefined,
  email: undefined,
  status: undefined,
  firstName: undefined,
  lastName: undefined,
  registerTimeStart: undefined,
  registerTimeEnd: undefined,
  createdTimeStart: undefined,
  createdTimeEnd: undefined,
})
const tableData = ref([])
const normalMemberDetailDrawerRef = ref()
const normalMemberSendPointsModalRef = ref()
const selectedKeys = ref([])
const tableLoading = ref(false)

function handleViewDetail(row: any) {
  normalMemberDetailDrawerRef.value?.showDrawer(row.memberId)
}
function handleSendPoints() {
  normalMemberSendPointsModalRef.value?.showModal(selectedKeys.value)
}

const { pagination, handlePageChange, handleSorterChange, search, refresh, handlePageSizeChange, searchAllParams } = useTableSearch({
  searchParams,
  isSort: true,
  immediate: true,
  fetchData: async (params: any) => {
    tableLoading.value = true
    try {
      const { data } = await getNormalMemberList(params)
      const { tableData: list, totalElements } = data?.value || {}
      tableData.value = list || []
      pagination.value.total = totalElements || 0
    }
    finally {
      tableLoading.value = false
    }
  },
})

const isSendPointsDisable = computed(() => {
  if (searchAllParams.value?.query?.storeId && selectedKeys.value.length !== 0) {
    return false
  }
  else {
    return true
  }
})

function handleSuccess() {
  Message.success(t('common.operationSuccessful'))
  selectedKeys.value = []
  refresh()
}

function handleSearch() {
  selectedKeys.value = []
  search()
}
</script>

<template>
  <div>
    <HeaderTitle />
    <NormalMemberListSearchBox v-model="searchParams" @search="handleSearch" />
    <RichTable
      v-model:selected-keys="selectedKeys"
      v-model:columns="columns"
      :data="tableData"
      :loading="tableLoading"
      row-key="memberId"
      :row-selection="{ type: 'checkbox', showCheckedAll: true }"
      :pagination="pagination"
      @sorter-change="handleSorterChange"
      @page-change="handlePageChange"
      @page-size-change="handlePageSizeChange"
    >
      <template #extra>
        <AButton v-isPermission="AUTH_CODE.fp_admin_user_user_normal_list_send_point" :disabled="isSendPointsDisable" type="primary" size="large" class="mr-3" @click="handleSendPoints">
          {{ $t('normalMemberList.sendPoints') }}
        </AButton>
      </template>
      <template #memberLevel="{ record }">
        <template v-if="isEmptyVal(record.memberLevel)">
          -
        </template>
        <div v-else class="mr-4 common-point-member">
          {{ record.memberLevel }}
        </div>
      </template>
      <template #userStatus="{ record }">
        <template v-if="isEmptyVal(record.memberStatus)">
          -
        </template>
        <ATag v-else :color="getUserStatusColor(record.memberStatus)">
          {{ $t(getUserStatusLabel(record.memberStatus)) }}
        </ATag>
      </template>
      <template #action="{ record }">
        <AButton type="text" size="small" @click="handleViewDetail(record)">
          {{ $t('common.viewDetail') }}
        </AButton>
      </template>
    </RichTable>
    <NormalMemberDetailDrawer ref="normalMemberDetailDrawerRef" />
    <NormalMemberSendPointsModal ref="normalMemberSendPointsModalRef" @success="handleSuccess" />
  </div>
</template>
