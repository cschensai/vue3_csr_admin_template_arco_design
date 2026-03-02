<script setup lang="ts">
const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  labelClass: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="w-260px last-of-type:pr-0">
    <div
      class="color-868686 mb-1 text-left text-16px"
      :class="labelClass"
    >
      {{ label }}:
    </div>
    <div class="w-260px">
      <slot />
    </div>
  </div>
</template>
