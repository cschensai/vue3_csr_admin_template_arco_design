<script setup lang="ts">
import { formatEmptyVal } from '~/utils/util'

interface Props {
  label: string
  value?: string | number
  labelClass?: string
  valueClass?: string
}

withDefaults(defineProps<Props>(), {
  labelClass: '',
  valueClass: '',
})
</script>

<template>
  <div class="detail-item-container">
    <div class="mb-8px text-16px font-bold" :class="labelClass">
      {{ label }}
    </div>
    <slot>
      <div class="color-868686 text-14px" :class="valueClass">
        {{ formatEmptyVal(value) }}
      </div>
    </slot>
  </div>
</template>
