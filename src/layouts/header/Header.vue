<script setup lang="ts">
import useLocale from '~/hooks/locale'
import { LOCALE_OPTIONS } from '~/locale'
import logoImg from '~/assets/logo.png'

const props = defineProps({
  tabBarStoreVisible: {
    type: Boolean,
    default: false,
  },
})
const menuStore = useMenuStore()
const { systemName } = menuStore
const { changeLocale, currentLocale } = useLocale()
const triggerBtn = ref()
const locales = [...LOCALE_OPTIONS]
function setDropDownVisible() {
  const event = new MouseEvent('click', {
    view: window,
    bubbles: true,
    cancelable: true,
  })
  triggerBtn.value.dispatchEvent(event)
}
</script>

<template>
  <div class="page-logo flex flex-items-end pb-18px pl-30px pt-16px">
    <img :src="logoImg">
    <span class="ml-8px font-size-13.5px font-bold">{{ systemName }}</span>
  </div>
  <div style="flex: 1; min-width: 0; display: grid; position: relative">
    <TheTabBar v-if="props.tabBarStoreVisible" />
  </div>
  <div class="choose-system pos-relative">
    <a-tooltip :content="$t('settings.language')">
      <div class="nav-btn" type="text" @click="setDropDownVisible">
        <i class="iconfont icon-lang text-9" />
      </div>
    </a-tooltip>
    <a-dropdown trigger="click" @select="(changeLocale as any)">
      <div ref="triggerBtn" class="trigger-btn" />
      <template #content>
        <a-doption
          v-for="item in locales"
          :key="item.value"
          :value="item.value"
        >
          <template #icon>
            <div class="w-14px">
              <icon-check v-show="item.value === currentLocale" />
            </div>
          </template>
          <div class="flex items-center">
            <a-image class="la-icon-img" :preview="false" :src="item.icon" />
            <div>{{ item.label }}</div>
          </div>
        </a-doption>
      </template>
    </a-dropdown>
  </div>
  <div
    class="choose-system"
    :class="props.tabBarStoreVisible ? '' : 'pad-top-12'"
  >
    <a-popover position="bottom" trigger="click">
      <div class="nav-btn">
        <i class="iconfont icon-menu text-9" />
      </div>
      <template #content>
        <SystemList />
      </template>
    </a-popover>
  </div>
  <div class="w-160px" :class="props.tabBarStoreVisible ? '' : 'pad-top-12'">
    <CurrentUserDropdown />
  </div>
</template>

<style scoped lang="less">
.page-logo {
  color: @main-primary-color;
  width: @main-side-width;
  height: 100%;
}
.choose-system {
  width: 25px;
  margin-right: 36px;
  padding-bottom: 10px;
}
.data-download {
  padding-bottom: 4px !important;
}
.more-point {
  padding: 6px;
  cursor: pointer;
}
.more-point:hover {
  background-color: #f2f3f5;
  border-radius: 6px;
}
.trigger-btn {
  position: absolute;
  bottom: 8px;
  margin-left: 18px;
}
.la-icon-img {
  width: 16px;
  margin-right: 5px;
}
.nav-btn {
  color: #333333;
  font-size: 36px;
  line-height: 36px;
  cursor: pointer;
  margin-bottom: -6px;
}
</style>
