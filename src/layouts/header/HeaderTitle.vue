<script setup lang="ts">
const props = defineProps({
  isSplit: {
    type: Boolean,
    default: false,
  },
})
const tabBarStore = useTabBarStore()
const getTabTitle = computed(() => {
  return tabBarStore.cacheTabs.find(item => item.name === tabBarStore.curTab)?.title
})
</script>

<template>
  <div class="-ml-5 -mt-5" :style="{ width: 'calc(100% + 40px)' }">
    <div class="w-full flex items-center justify-between bg-white p-5">
      <h2 class="text-28px font-bold lh-none">
        {{ getTabTitle }}
      </h2>
      <slot />
    </div>
    <div v-if="props.isSplit" class="mb-5 h-5 w-full bg-#f9fafb" />
  </div>
</template>
