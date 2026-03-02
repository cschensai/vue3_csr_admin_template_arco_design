<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { TableColumnData } from '@arco-design/web-vue/es/table/interface'
import RichDrawer from '~/components/RichDrawer/index.vue'
import DetailRow from '~/components/DetailRow/index.vue'
import type { DetailRowItem } from '~/components/DetailRow/index.vue'
import { getUserStatusColor, getUserStatusLabel } from '~/utils/crm'
import { getNormalMemberDetail, getPointsDetail } from '~/api/crm'
import { formatEmptyVal, getShowPrice, isEmptyVal } from '~/utils/util'

interface MemberDetail {
  updatedTime?: string
  email?: string
  storeName?: string
  registerTime?: string
  memberStatus?: 0 | 1
  memberLevel?: string
  totalOrderCount?: number
  totalOrderAmount?: number
  lifetimePoints?: string
  availablePoints?: string
  pendingPoints?: string
  expiringSoonPoints?: string
  expiredPoints?: string
  currency?: string
}
const { t } = useI18n()

const richDrawerRef = ref<InstanceType<typeof RichDrawer>>()
const memberId = ref()
const detailData = ref<MemberDetail>({})

const columns = ref([
  {
    title: t('normalMemberDetailDrawer.creatTime'),
    dataIndex: 'createdTime',
  },
  {
    title: t('normalMemberDetailDrawer.pointType'),
    dataIndex: 'type',
    width: 104,
  },
  {
    title: t('normalMemberDetailDrawer.reason'),
    dataIndex: 'reason',
    ellipsis: true,
    tooltip: true,
    width: 260,
  },
  {
    title: t('normalMemberDetailDrawer.pointsChangeAmount'),
    dataIndex: 'qty',
    render({ record, column }) {
      const qty = record[column.dataIndex as string]
      if (isEmptyVal(qty)) {
        return '-'
      }
      return qty > 0 ? `+${qty}` : qty
    },
  },
  {
    title: t('normalMemberDetailDrawer.orderNumber'),
    dataIndex: 'relatedTransId',
    width: 260,
  },
],
)
const pagination = ref({
  current: 1,
  pageSize: 20,
  total: 0,
})

const userRow = computed<DetailRowItem[]>(() => [
  {
    span: 8,
    label: t('proMemberDetailDrawer.userEmail'),
    value: detailData.value.email,
  },
  {
    span: 6,
    label: t('proMemberDetailDrawer.userStore'),
    value: detailData.value.storeName,
  },
  {
    span: 5,
    label: t('common.createdTime'),
    value: detailData.value.registerTime,
  },
  {
    span: 5,
    label: t('common.userStatus'),
    value: detailData.value.memberStatus,
    slotName: 'userStatus',
  },
])
const memberInfoRow = computed<DetailRowItem[]>(() => [
  {
    span: 8,
    label: t('normalMemberList.memberLevel'),
    value: detailData.value.memberLevel,
    slotName: 'memberLevel',
  },
  {
    span: 8,
    label: t('normalMemberDetailDrawer.orderQuantity'),
    value: detailData.value.totalOrderCount,
  },
  {
    span: 8,
    label: t('normalMemberDetailDrawer.consumptionAmount'),
    value: getShowPrice(detailData.value.totalOrderAmount, detailData.value.currency),
  },
  {
    span: 8,
    label: t('normalMemberDetailDrawer.allPoints'),
    value: detailData.value.lifetimePoints,
  },
  {
    span: 8,
    label: t('normalMemberDetailDrawer.availablePoints'),
    value: detailData.value.availablePoints,
  },
  {
    span: 8,
    label: t('normalMemberDetailDrawer.pendingPoints'),
    value: detailData.value.pendingPoints,
  },
  {
    span: 8,
    label: t('normalMemberDetailDrawer.expiringPoints'),
    value: detailData.value.expiringSoonPoints,
  },
  {
    span: 8,
    label: t('normalMemberDetailDrawer.expiredPoints'),
    value: detailData.value.expiredPoints,
  },
])

const tableData = ref<any[]>([])
const tableLoading = ref(false)
const detailLoading = ref(false)

function showDrawer(id: any) {
  memberId.value = id
  pagination.value.current = 1
  richDrawerRef.value?.showDrawer()
  getDetailData()
  getTableData()
}

async function getDetailData() {
  detailLoading.value = true
  try {
    const { data } = await getNormalMemberDetail({ memberId: memberId.value })
    detailData.value = data.value || {}
  }
  finally {
    detailLoading.value = false
  }
}

async function getTableData() {
  tableLoading.value = true
  try {
    const { data } = await getPointsDetail({
      pageNo: pagination.value.current,
      pageSize: pagination.value.pageSize,
      query: memberId.value,
    })
    const { tableData: list, totalElements } = data?.value || {}
    tableData.value = list || []
    pagination.value.total = totalElements || 0
  }
  finally {
    tableLoading.value = false
  }
}
function handlePageChange(page: number) {
  pagination.value.current = page
  getTableData()
}
defineExpose({
  showDrawer,
})
</script>

<template>
  <RichDrawer ref="richDrawerRef" placement="right" :width="1000" :footer="false">
    <template #title>
      <a-space align="center">
        <p class="text-24px font-bold">
          {{ $t('proMemberDetailDrawer.title') }}
        </p>
        <p class="color-868686 text-14px">
          {{ $t('proMemberDetailDrawer.lastUpdateTime') }} {{ formatEmptyVal(detailData.updatedTime) }}
        </p>
      </a-space>
    </template>
    <div class="relative">
      <DetailRow :items="userRow" row-class="pt-24px">
        <template #userStatus>
          <a-tag :color="getUserStatusColor(detailData.memberStatus)">
            {{ $t(getUserStatusLabel(detailData.memberStatus)) }}
          </a-tag>
        </template>
      </DetailRow>
      <div class="py-24px text-20px font-bold">
        {{ $t('proMemberDetailDrawer.memberRelatedInformation') }}
      </div>
      <DetailRow :items="memberInfoRow" :gutter="[12, 24]">
        <template #memberLevel>
          <div class="common-point-member">
            {{ detailData.memberLevel }}
          </div>
        </template>
      </DetailRow>
      <div v-if="detailLoading" class="absolute bottom-0 left-0 right-0 top-0 flex items-center justify-center bg-#f9fafb">
        <a-spin dot />
      </div>
    </div>
    <div class="pt-24px text-20px font-bold">
      {{ $t('normalMemberDetailDrawer.pointsDetail') }}
    </div>
    <RichTable
      v-model:columns="columns"
      :pagination="pagination"
      :data="tableData"
      :loading="tableLoading"
      @page-change="handlePageChange"
    />
  </RichDrawer>
</template>
