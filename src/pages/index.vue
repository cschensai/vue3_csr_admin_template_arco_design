<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const menuStore = useMenuStore()
const { systemName } = menuStore
</script>

<template>
  <div class="home-index h-full rounded-sm bg-white">
    {{ t("settings.index.welcome") }} {{ systemName }}
  </div>
</template>

<style scoped lang="less">
.home-index {
  font-size: 26px;
  text-align: center;
  letter-spacing: 6px;
  padding-top: 300px;
}
</style>
