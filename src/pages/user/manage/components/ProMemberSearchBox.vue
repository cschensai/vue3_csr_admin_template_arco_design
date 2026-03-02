<script setup lang="ts">
import { USER_STATUS_OPTIONS } from '~/config/constant'

interface SearchParams {
  storeId: number | undefined
  level: number | undefined
  userId: string | undefined
  email: string | undefined
  status: boolean | undefined
  firstName: string | undefined
  lastName: string | undefined
  // 注册时间
  registerAtFrom: string | undefined
  registerAtTo: string | undefined
  // shopify 注册时间
  createAtFrom: string | undefined
  createAtTo: string | undefined
}

const props = defineProps<{
  searchLoading: boolean
  exportLoading: boolean
}>()

const emit = defineEmits<{
  search: []
  export: []
}>()

const searchParams = defineModel<SearchParams>({ required: true })

// 生成 PRO_MEMBER_LEVEL 数组（1-14）
const PRO_MEMBER_LEVEL = Array.from({ length: 14 }, (_, index) => ({
  label: `PRO${index + 1}`,
  value: index + 1,
}))

function handleSearch() {
  emit('search')
}

function handleExport() {
  emit('export')
}

function handleCreatedTimeChange(value: string[]) {
  searchParams.value.registerAtFrom = value?.[0] || undefined
  searchParams.value.registerAtTo = value?.[1] || undefined
}

function handleShopifyCreatedTimeChange(value: string[]) {
  searchParams.value.createAtFrom = value?.[0] || undefined
  searchParams.value.createAtTo = value?.[1] || undefined
}
</script>

<template>
  <a-space wrap size="large" align="end">
    <SearchItem :label="$t('common.store')">
      <StoreSelect v-model="searchParams.storeId" />
    </SearchItem>
    <SearchItem :label="$t('common.proLevel')">
      <a-select
        v-model="searchParams.level" allow-clear size="large"
        :placeholder="$t('common.pleaseSelect')" :options="PRO_MEMBER_LEVEL"
      />
    </SearchItem>
    <SearchItem :label="$t('common.userId')">
      <a-input
        v-model="searchParams.userId" allow-clear size="large"
        :placeholder="$t('common.pleaseInput')"
      />
    </SearchItem>
    <SearchItem :label="$t('common.email')">
      <a-input
        v-model="searchParams.email" allow-clear size="large"
        :placeholder="$t('common.pleaseInput')"
      />
    </SearchItem>
    <SearchItem :label="$t('common.userStatus')">
      <a-select
        v-model="searchParams.status" allow-clear size="large"
        :placeholder="$t('common.pleaseSelect')"
      >
        <a-option v-for="option in USER_STATUS_OPTIONS" :key="option.value" :value="option.value">
          {{ $t(option.label) }}
        </a-option>
      </a-select>
    </SearchItem>
    <SearchItem :label="$t('common.firstname')">
      <a-input
        v-model="searchParams.firstName" allow-clear size="large"
        :placeholder="$t('common.pleaseInput')"
      />
    </SearchItem>
    <SearchItem :label="$t('common.lastname')">
      <a-input
        v-model="searchParams.lastName" allow-clear size="large"
        :placeholder="$t('common.pleaseInput')"
      />
    </SearchItem>
    <SearchItem :label="$t('common.createdTime')">
      <a-range-picker size="large" @change="handleCreatedTimeChange" />
    </SearchItem>
    <SearchItem :label="$t('common.shopifyCreatedTime')">
      <a-range-picker size="large" @change="handleShopifyCreatedTimeChange" />
    </SearchItem>
    <a-button type="primary" class="min-w-100px" size="large" :loading="searchLoading" @click="handleSearch">
      {{ $t('common.search') }}
    </a-button>
    <!-- <a-button type="primary" class="min-w-100px" size="large" :loading="exportLoading" @click="handleExport">
      {{ $t('common.export') }}
    </a-button> -->
  </a-space>
</template>

<style lang="less" scoped></style>
