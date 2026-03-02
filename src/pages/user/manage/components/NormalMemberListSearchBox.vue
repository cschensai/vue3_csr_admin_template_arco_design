<script setup lang="ts">
import { USER_STATUS_OPTIONS } from '~/config/constant'

interface SearchParams {
  storeId: number | undefined
  level: string | undefined
  userId: string | undefined
  email: string | undefined
  status: string | undefined
  firstName: string | undefined
  lastName: string | undefined
  registerTimeStart: string | undefined
  registerTimeEnd: string | undefined
  createdTimeStart: string | undefined
  createdTimeEnd: string | undefined
}

const emit = defineEmits<{
  (e: 'search'): void
}>()

const searchParams = defineModel<SearchParams>({ required: true })

// 生成 POINT_MEMBER_LEVEL 数组（0-4）
const POINT_MEMBER_LEVEL = Array.from({ length: 5 }, (_, index) => ({
  label: `V${index}`,
  value: index,
}))

function handleSearch() {
  emit('search')
}
function handleRegisterTimeChange(value: string[]) {
  searchParams.value.registerTimeStart = value?.[0] || undefined
  searchParams.value.registerTimeEnd = value?.[1] || undefined
}
function handleShopifyCreatedTimeChange(value: string[]) {
  searchParams.value.createdTimeStart = value?.[0] || undefined
  searchParams.value.createdTimeEnd = value?.[1] || undefined
}
</script>

<template>
  <a-space wrap size="large" align="end">
    <SearchItem :label="$t('common.store')">
      <StoreSelect v-model="searchParams.storeId" />
    </SearchItem>
    <SearchItem :label="$t('normalMemberList.memberLevel')">
      <a-select
        v-model="searchParams.level" allow-clear size="large" :options="POINT_MEMBER_LEVEL" :placeholder="$t('common.pleaseSelect')"
      />
    </SearchItem>
    <SearchItem :label="$t('common.userId')">
      <a-input v-model="searchParams.userId" allow-clear size="large" :placeholder="$t('common.pleaseInput')" />
    </SearchItem>
    <SearchItem :label="$t('common.email')">
      <a-input v-model="searchParams.email" allow-clear size="large" :placeholder="$t('common.pleaseInput')" />
    </SearchItem>
    <SearchItem :label="$t('common.userStatus')">
      <a-select
        v-model="searchParams.status" allow-clear size="large" :placeholder="$t('common.pleaseSelect')"
      >
        <a-option v-for="option in USER_STATUS_OPTIONS" :key="option.value" :value="option.value">
          {{ $t(option.label) }}
        </a-option>
      </a-select>
    </SearchItem>
    <SearchItem :label="$t('common.firstname')">
      <a-input v-model="searchParams.firstName" allow-clear size="large" :placeholder="$t('common.pleaseInput')" />
    </SearchItem>
    <SearchItem :label="$t('common.lastname')">
      <a-input v-model="searchParams.lastName" allow-clear size="large" :placeholder="$t('common.pleaseInput')" />
    </SearchItem>
    <SearchItem :label="$t('common.createdTime')">
      <a-range-picker size="large" @change="handleRegisterTimeChange" />
    </SearchItem>
    <SearchItem :label="$t('common.shopifyCreatedTime')">
      <a-range-picker size="large" @change="handleShopifyCreatedTimeChange" />
    </SearchItem>
    <a-button type="primary" class="min-w-100px" size="large" @click="handleSearch">
      {{ $t('common.search') }}
    </a-button>
  </a-space>
</template>

<style lang="less" scoped></style>
