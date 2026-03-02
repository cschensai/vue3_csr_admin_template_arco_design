<script setup lang="ts">
// name是递归的重点
defineOptions({
  name: 'MenuItemIterator',
})

defineProps({
  submenu: {
    type: Object,
    required: true,
    default: () => ({}),
  },
})
</script>

<template>
  <ASubMenu
    v-if="submenu.children && submenu.children.length > 0"
    :key="submenu.name || submenu.meta.locale"
  >
    <template v-if="submenu.meta.icon" #icon>
      <span :class="`iconfont icon-${submenu.meta.icon}`" />
    </template>
    <template #title>
      {{ submenu.meta.locale }}
    </template>
    <!-- @handle-navigate递归继续向上抛 -->
    <MenuItemIterator
      v-for="menu in submenu.children"
      :key="menu.name || menu.meta.locale"
      :submenu="menu"
      @handle-navigate="$emit('handleNavigate', $event)"
    />
  </ASubMenu>
  <AMenuItem
    v-else
    :key="submenu.name || submenu.meta.locale"
    @click="$emit('handleNavigate', submenu.name)"
  >
    <template v-if="submenu.meta.icon" #icon>
      <span :class="`iconfont icon-${submenu.meta.icon}`" />
    </template>
    {{ submenu.meta.locale }}
  </AMenuItem>
</template>
