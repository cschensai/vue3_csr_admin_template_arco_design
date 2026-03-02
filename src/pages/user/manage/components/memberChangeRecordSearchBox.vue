<script setup lang="ts">
interface SearchParams {
  storeId: number | undefined
  userId: string | undefined
  email: string | undefined
  convertedAtFrom: string | undefined
  convertedAtTo: string | undefined
}

const props = defineProps<{
  searchLoading: boolean
}>()

const emit = defineEmits<{
  search: []
}>()

const searchParams = defineModel<SearchParams>({ required: true })

function handleSwitchTimeChange(value: string[]) {
  searchParams.value.convertedAtFrom = value?.[0] || undefined
  searchParams.value.convertedAtTo = value?.[1] || undefined
}
function handleSearch() {
  emit('search')
}
</script>

<template>
  <a-space wrap size="large" align="end">
    <SearchItem :label="$t('common.store')">
      <StoreSelect v-model="searchParams.storeId" />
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
    <SearchItem :label="$t('memberChangeRecord.search.switchTime')">
      <a-range-picker size="large" @change="handleSwitchTimeChange" />
    </SearchItem>
    <a-button type="primary" class="min-w-100px" size="large" :loading="searchLoading" @click="handleSearch">
      {{ $t('common.search') }}
    </a-button>
  </a-space>
</template>

<style lang="less" scoped></style>
