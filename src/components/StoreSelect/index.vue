<script setup lang="ts">
import { getStoreList } from '~/api/public'

const model = defineModel<number | undefined>({ required: true })
const options = ref<{ storeId: number, storeName: string }[]>([
])
const loading = ref(true)
async function getOptions() {
  try {
    loading.value = true
    const { data } = await getStoreList()
    options.value = data.value
  }
  catch (error) {
    console.error(error)
  }
  finally {
    loading.value = false
  }
}

onMounted(() => {
  getOptions()
})
</script>

<template>
  <a-select v-model="model" size="large" :placeholder="$t('common.pleaseSelect')" :loading="loading" allow-clear>
    <a-option v-for="option in options" :key="option.storeId" :value="option.storeId">
      {{ option.storeName }}
    </a-option>
  </a-select>
</template>
