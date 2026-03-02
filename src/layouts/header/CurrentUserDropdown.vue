<script setup lang="ts">
import { logout } from '~/api/_user'

const menuStore = useMenuStore()

const updatePasswordVisible = ref(false)
</script>

<template>
  <a-dropdown>
    <div class="dropdown-div">
      <CurrentUserName :user-name="menuStore.currentUserName" class="pad-bot-12" />
      <div class="p-t-3px">
        <icon-caret-down />
      </div>
    </div>
    <template #content>
      <div class="userinfo-and-loginset">
        <CurrentUserName :is-dropdown="true" :user-name="menuStore.currentUserName" :tenant-name="menuStore.currentUserTenantName" />
        <a-doption @click="updatePasswordVisible = true">
          {{ $t('navbar.action.changePassword') }}
        </a-doption>
        <a-doption @click="logout()">
          {{ $t('navbar.action.logout') }}
        </a-doption>
      </div>
    </template>
  </a-dropdown>
  <HeaderUpdatePassword :visible="updatePasswordVisible" @close-modal="updatePasswordVisible = false" />
</template>

<style scoped lang="less">
.dropdown-div {
  display: flex;
  justify-content: space-between;
  padding-right: 36px;
}
.arco-dropdown-open .arco-icon-caret-down {
  transform: rotate(180deg);
}
.userinfo-and-loginset {
  width: 282px;
  padding-left: 16px;
}
</style>
