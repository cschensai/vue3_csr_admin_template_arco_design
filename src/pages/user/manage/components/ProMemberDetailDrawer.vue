<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import RichDrawer from '~/components/RichDrawer/index.vue'
import DetailRow from '~/components/DetailRow/index.vue'
import type { DetailRowItem } from '~/components/DetailRow/index.vue'
import { getUserStatusColor, getUserStatusLabel } from '~/utils/crm'
import { getProAccountDetail } from '~/api/crm'
import { getShowPrice, isEmptyVal } from '~/utils/util'

const { t } = useI18n()
const richDrawerRef = ref<InstanceType<typeof RichDrawer>>()
const loading = ref(true)
const detailData = ref<any>({})

async function showDrawer(id: string) {
  loading.value = true
  richDrawerRef.value?.showDrawer()
  try {
    const { data } = await getProAccountDetail({ id })
    detailData.value = data.value || {}
  }
  catch (error) {
    console.error(error)
  }
  finally {
    loading.value = false
  }
}

function closeDrawer() {
  richDrawerRef.value?.closeDrawer()
}

// 用户信息行配置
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
    value: detailData.value.createdAt,
  },
  {
    span: 5,
    label: t('common.userStatus'),
    slotName: 'userStatus',
    value: detailData.value.status,
  },
])
// 会员信息行配置
const memberInfoRow = computed<DetailRowItem[]>(() => [
  {
    span: 8,
    label: t('common.proLevel'),
    slotName: 'proLevel',
    value: detailData.value.level,
  },
  {
    span: 8,
    label: t('proMemberDetailDrawer.totalOrderCount'),
    value: detailData.value.lifetimeCompleteCount,
  },
  {
    span: 8,
    label: t('proMemberDetailDrawer.totalConsumptionAmount'),
    value: getShowPrice(detailData.value.lifetimeSpending, detailData.value.primaryCurrency),
  },
  {
    span: 8,
    label: t('proMemberDetailDrawer.totalConsumptionAmountYear'),
    value: getShowPrice(detailData.value.revenue, detailData.value.primaryCurrency),
  },
  {
    span: 8,
    label: t('proMemberDetailDrawer.type'),
    value: detailData.value.purpose,
  },
  {
    span: 8,
    label: t('proMemberDetailDrawer.distributionChannel'),
    value: detailData.value.customDistributionChannel,
    show: detailData.value.purpose === 'Distribution',
  },
  {
    span: 8,
    label: t('proMemberDetailDrawer.deliveryWarehouse'),
    value: detailData.value.fulfillmentWarehouse,
    show: detailData.value.purpose === 'Distribution',
  },
  {
    span: 8,
    label: t('proMemberDetailDrawer.companyName'),
    value: detailData.value.name,
  },
  {
    span: 8,
    label: t('proMemberDetailDrawer.phoneAreaCode'),
    value: isEmptyVal(detailData.value.telephone) ? '-' : `${detailData.value.telDialCode} ${detailData.value.telephone}`,
  },
  {
    span: 8,
    label: t('proMemberDetailDrawer.businessType'),
    value: detailData.value.businessTrade,
  },
  {
    span: 8,
    label: t('proMemberDetailDrawer.annualPurchaseAmount'),
    value: detailData.value.annualPurchaseVolume,
  },
])
function getMemberClass(label: string) {
  const upperLabel = label?.toUpperCase()
  if (upperLabel?.includes('PRO')) {
    return 'common-pro-member'
  }
  if (upperLabel?.includes('V')) {
    return 'common-point-member'
  }
  return ''
}
const columns = ref<any[]>([
  {
    title: t('common.time'),
    dataIndex: 'changedAt',
  },
  {
    title: t('proMemberDetailDrawer.originalProLevel'),
    dataIndex: 'fromLevel',
    slotName: 'originalProLevel',
  },
  {
    title: t('proMemberDetailDrawer.newProLevel'),
    dataIndex: 'toLevel',
    slotName: 'newProLevel',
  },
])

defineExpose({
  showDrawer,
  closeDrawer,
})
</script>

<template>
  <RichDrawer ref="richDrawerRef" placement="right" :width="1000" :footer="false">
    <template #title>
      <a-space align="center">
        <p class="text-24px font-bold">
          {{ $t('proMemberDetailDrawer.title') }}
        </p>
        <p v-if="!loading" class="color-868686 text-14px">
          {{ $t('proMemberDetailDrawer.lastUpdateTime') }} {{ detailData.updatedAt }}
        </p>
      </a-space>
    </template>

    <div v-if="loading" class="h-full w-full flex items-center justify-center">
      <a-spin dot />
    </div>
    <div v-else>
      <!-- 用户信息行 -->
      <DetailRow :items="userRow" row-class="pt-24px">
        <template #userStatus>
          <a-tag :color="getUserStatusColor(detailData.status)">
            {{ $t(getUserStatusLabel(detailData.status)) }}
          </a-tag>
        </template>
      </DetailRow>

      <!-- 会员信息行 -->
      <div class="py-24px text-20px font-bold">
        {{ $t('proMemberDetailDrawer.memberRelatedInformation') }}
      </div>

      <DetailRow :items="memberInfoRow" :gutter="[12, 24]">
        <template #proLevel>
          <div class="common-pro-member">
            {{ detailData.level }}
          </div>
        </template>
      </DetailRow>

      <!-- 会员等级变更记录表格 -->
      <RichTable
        v-model:columns="columns"
        :data="detailData.proAccountLevelChangelogEntityList"
        :pagination="false"
      >
        <template #originalProLevel="{ record }">
          <div :class="getMemberClass(record.fromLevel)">
            {{ record.fromLevel }}
          </div>
        </template>
        <template #newProLevel="{ record }">
          <div :class="getMemberClass(record.toLevel)">
            {{ record.toLevel }}
          </div>
        </template>
      </RichTable>
    </div>
  </RichDrawer>
</template>
