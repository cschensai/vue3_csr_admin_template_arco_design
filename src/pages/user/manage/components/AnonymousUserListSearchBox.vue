<script setup lang="ts">
interface SearchParams {
  storeId: number | undefined
  email: string | undefined
}

const emit = defineEmits<{
  (e: 'search'): void
}>()

const searchParams = defineModel<SearchParams>({ required: true })

function handleSearch() {
  emit('search')
}
</script>

<template>
  <a-space wrap size="large" align="end">
    <SearchItem :label="$t('common.store')">
      <StoreSelect v-model="searchParams.storeId" />
    </SearchItem>
    <SearchItem :label="$t('common.email')">
      <a-input v-model="searchParams.email" size="large" allow-clear :placeholder="$t('common.pleaseInput')" />
    </SearchItem>
    <a-button type="primary" class="min-w-100px" size="large" @click="handleSearch">
      {{ $t('common.search') }}
    </a-button>
  </a-space>
</template>

<style lang="less" scoped></style>
