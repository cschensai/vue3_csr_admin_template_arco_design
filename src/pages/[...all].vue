<script setup lang="ts">
import { useI18n } from 'vue-i18n'
</script>

<template>
  <AResult status="404" class="result-item" :subtitle="$t('404.pageNotFound')">
    <template #extra>
      <a-button type="primary" size="large" @click="$router.replace('/')">
        {{ $t('404.back') }}
      </a-button>
    </template>
  </AResult>
</template>

<style lang="less" scoped>
.result-item {
  :deep(.arco-result-icon-tip) {
    width: 300px;
    height: 300px;
  }

  :deep(.arco-result-subtitle) {
    font-size: 24px;
    font-weight: 500;
  }
}
</style>
