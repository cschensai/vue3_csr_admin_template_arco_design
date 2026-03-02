<template>
  <AResult status="403" class="result-item" :subtitle="$t('403.title')">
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
