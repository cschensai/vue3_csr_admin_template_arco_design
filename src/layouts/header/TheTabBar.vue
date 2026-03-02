<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const router = useRouter()
const route = useRoute()
const tabBarStore = useTabBarStore()
const { t } = useI18n()
// #region contextmenu
const top = ref(0)
const left = ref(0)
const triggerBtn = ref()
const locales = [
  {
    label: t('navbar.tab.close'),
    value: '0',
  },
  {
    label: t('navbar.tab.closeOther'),
    value: '1',
  },
  {
    label: t('navbar.tab.closeRight'),
    value: '2',
  },
]
const selItem = ref({})
const selIndex = ref(null)

function openMenu(item, index, $event) {
  selItem.value = item
  selIndex.value = index
  top.value = `${$event.clientY}px`
  left.value = `${$event.clientX}px`
  const event = new MouseEvent('contextmenu', {
    view: window,
    bubbles: true,
    cancelable: true,
    button: 2,
  })
  triggerBtn.value.dispatchEvent(event)
}

function changeDropdown(val) {
  if (val === '0')
    tabBarStore.deleteTab(selItem.value.name)
  else if (val === '1')
    tabBarStore.deleteOthersTab(selItem.value)
  else if (val === '2')
    tabBarStore.deleteRightsizeTab(selItem.value.name, selIndex.value)
}
// #endregion

watch(
  () => [route.name, route.query.t],
  () => {
    tabBarStore.setCurTab(route)
  },
  { immediate: true },
)
watch(
  () => tabBarStore.curTab,
  (val) => {
    // router.push(tabBarStore.cacheRoutes[val])

    if (!val.includes('-detail'))
      tabBarStore.pervTab = val

    // if(taskBar.value.length){
    try {
      if (val)
        router.push(tabBarStore.cacheRoutes[val])
    }
    catch (err) {
      router.go(-1)
    }
  },
)
</script>

<template>
  <ATabs
    v-model:active-key="tabBarStore.curTab"
    type="card"
    hide-content
    :editable="tabBarStore.cacheTabs.length > 1"
    style="width: 100%"
    class="menu-tabs"
    :class="[tabBarStore.cacheTabs.length === 1 ? 'one-menu-tabs' : '']"
    @delete="name => tabBarStore.deleteTab(name as string)"
  >
    <ATabPane
      v-for="(item, index) in tabBarStore.cacheTabs"
      :key="item.name"
      :title="item.title"
    >
      <template #title>
        <div
          class="contextmenu-wrap"
          @contextmenu.prevent.enter.stop="openMenu(item, index, $event)"
        >
          {{ item.title }}
        </div>
      </template>
    </ATabPane>
  </ATabs>

  <a-dropdown trigger="contextMenu" position="bl" @select="(changeDropdown as any)">
    <div ref="triggerBtn" :style="{ top, left, height: '0' }" class="trigger-btn" />
    <template #content>
      <a-doption v-for="item in locales" :key="item.value" :value="item.value">
        <div class="flex items-center">
          <div>{{ item.label }}</div>
        </div>
      </a-doption>
    </template>
  </a-dropdown>
</template>

<style scoped lang="less">
:deep(.arco-tabs-tab .arco-tabs-tab-close-btn) {
  position: absolute;
  right: 16px;
}
:deep(.arco-tabs-tab-title) {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  .contextmenu-wrap {
    padding: 4px 38px 4px 16px;
  }
}
:deep(.arco-tabs-nav::before) {
  display: none;
}
:deep(.arco-tabs-tab) {
  margin: 0 4px 0 0 !important;
  padding: 4px 10px !important;
  background-color: transparent;
  border: none;
  font-weight: 400;
  padding: unset !important;

  &:hover {
    .arco-tabs-tab-close-btn {
      visibility: visible;
    }
  }
  .arco-tabs-tab-close-btn {
    visibility: hidden;
  }
}

.one-menu-tabs {
  :deep(.arco-tabs-tab) {
    &:first-of-type {
      .arco-tabs-tab-title {
        .contextmenu-wrap {
          padding: 4px 16px !important;
        }
      }
    }
  }
}
:deep(.arco-tabs-tab-active) {
  background: white !important;
  color: #165dff !important;
  padding: unset !important;

  .arco-tabs-tab-close-btn {
    visibility: visible;
  }
}

.trigger-btn {
  position: fixed;
  bottom: 8px;
  margin-left: 18px;
}
</style>
