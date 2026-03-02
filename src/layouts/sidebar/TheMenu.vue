<script setup lang="ts">
import type { RouteNamedMap } from 'vue-router/auto-routes'
import { IconToLeft, IconToRight } from '@arco-design/web-vue/es/icon'

const modelCollapsed = defineModel('collapsed', {
  type: Boolean,
  default: false,
})

const router = useRouter()
const route = useRoute()

const menuStore = useMenuStore()
const { systemName } = menuStore
const menus = menuStore.list
const items = menuStore.all

const selectedKeys = ref<string[]>([])
watch(
  () => route.name,
  () => {
    const cur = route.name as string
    const curSplit = cur.split('-')
    if (cur.endsWith('-detail')) {
      const name = items.find(item =>
        item.name?.startsWith(
          curSplit[0] + (curSplit.length > 2 ? `-${curSplit[1]}` : ''),
        ),
      )?.name
      if (name)
        selectedKeys.value = [name]
    }
    else {
      selectedKeys.value = [cur]
    }
  },
  { immediate: true },
)

const openKeys = ref<string[]>([])

// 递归查找菜单项并收集所有父级菜单的 key
function findMenuPath(menuList: any[], targetName: string, path: string[] = []): string[] | null {
  for (const menu of menuList) {
    const menuKey = menu.name || menu.meta.locale
    const currentPath = [...path, menuKey]

    // 如果当前菜单匹配，返回路径（不包括自己）
    if (menu.name === targetName) {
      return path
    }

    // 如果有子菜单，递归查找
    if (menu.children && menu.children.length > 0) {
      const result = findMenuPath(menu.children, targetName, currentPath)
      if (result !== null) {
        return result
      }
    }
  }
  return null
}

watch(
  () => route.name,
  (val) => {
    if (!val)
      return

    const menuPath = findMenuPath(menus, val as string)
    if (menuPath && menuPath.length > 0) {
      openKeys.value = Array.from(new Set(openKeys.value.concat(menuPath)))
    }
  },
  { immediate: true },
)

function goto(name: keyof RouteNamedMap) {
  if (name.indexOf('http') === 0) {
    window.open(name, '_blank')
    return
  }
  // name就是path的概念
  router.push({ name })
}
</script>

<template>
  <div class="menu-scrollbar-thumb h-full w-220px overflow-y-auto">
    <div class="mb-2 flex items-center border-b border-gray-1 p-1">
      <span v-show="!modelCollapsed" class="ml-2 flex-1">
        {{ systemName }}
      </span>
      <ATooltip
        :key="modelCollapsed"
        position="right"
        trigger="hover"
        :content="modelCollapsed ? $t('common.expand') : $t('common.collapse')"
        @click="modelCollapsed = !modelCollapsed"
      >
        <AButton type="text" class="h-10! w-10! text-gray-5! hover:bg-gray-1!">
          <template #icon>
            <component :is="modelCollapsed ? IconToRight : IconToLeft" />
          </template>
        </AButton>
      </ATooltip>
    </div>

    <AMenu
      v-model:collapsed="modelCollapsed"
      v-model:selected-keys="selectedKeys"
      v-model:open-keys="openKeys"
      :level-indent="16"
      auto-open-selected
    >
      <template
        v-for="submenu in menus"
        :key="submenu.name || submenu.meta.locale"
      >
        <MenuItemIterator :submenu="submenu" @handle-navigate="goto" />
      </template>
    </AMenu>
  </div>
</template>

<style scoped lang="less">
.menu-scrollbar-thumb {
  &::-webkit-scrollbar {
    /* 滚动条宽度 */
    width: 1px;
    height: 1px;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 3px;
    background-color: transparent;
  }

  &::-webkit-scrollbar-thumb:hover,
  &::-webkit-scrollbar-thumb:active {
    background-color: transparent;
  }
}
</style>
