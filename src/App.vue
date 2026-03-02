<script setup lang="ts">
import useLocale from '~/hooks/locale'

const { localeComponents } = useLocale()

const route = useRoute()
const collapsed = ref(false)

const menuStore = useMenuStore()
const tabBarStore = useTabBarStore()
const spinStore = useSpinStore()
const showHeader = ref<boolean>(true)
</script>

<template>
  <AConfigProvider :locale="localeComponents" :global="true" size="small">
    <ALayout class="h-full">
      <a-layout-header
        v-if="showHeader"
        class="layout-header h-59px flex flex-items-end"
      >
        <Header :tab-bar-store-visible="tabBarStore.visible" />
      </a-layout-header>
      <ALayout style="min-height: 0">
        <ALayoutSider
          v-if="menuStore.visible"
          :width="220"
          :collapsed="collapsed"
        >
          <TheMenu v-model:collapsed="collapsed" />
        </ALayoutSider>
        <ALayoutContent
          class="box-border flex flex-col bg-#f9fafb"
          :class="menuStore.visible ? 'px-5 py-5' : ''"
        >
          <div class="flex-1 overflow-auto rounded-8px bg-white p-5">
            <RouterView v-slot="{ Component }">
              <component :is="Component" :key="route.fullPath" />
            </RouterView>
          </div>
        </ALayoutContent>
      </ALayout>
      <a-spin
        v-if="spinStore.visible"
        :loading="true"
        :size="36"
        class="app-spin"
      />
    </ALayout>
  </AConfigProvider>
</template>

<style scoped lang="less">
.layout-header {
  box-shadow: 2px 0 4px 2px #b7b7b7;
  z-index: 1;
}

.app-spin {
  width: 100%;
  height: 100%;
  position: fixed;
  text-align: center;
  line-height: 100vh;
  z-index: 666666;
}
</style>
