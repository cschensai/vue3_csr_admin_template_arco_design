<script setup lang="ts">
defineOptions({
  inheritAttrs: false,
})
const attrs = useAttrs()
// 黑名单属性列表
const BLACK_ATTR_LIST = ['defaultVisible', 'default-visible', 'onUpdate:visible', 'visible']
const modalAttrs = computed(() => {
  const result = {}
  for (const key in attrs) {
    if (Object.prototype.hasOwnProperty.call(attrs, key)) {
      if (BLACK_ATTR_LIST.includes(key)) {
        continue
      }
      result[key] = attrs[key]
    }
  }
  return result
})
defineExpose({
  showDrawer,
  closeDrawer,
})
const visible = ref(false)

// 展示弹窗
function showDrawer() {
  visible.value = true
}
// 关闭弹窗
function closeDrawer() {
  visible.value = false
}
</script>

<template>
  <a-drawer v-model:visible="visible" v-bind="modalAttrs">
    <!-- 动态透传所有插槽 -->
    <template v-for="(_, name) in $slots" :key="name" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps || {}" />
    </template>
  </a-drawer>
</template>

<style lang="less" scoped>

</style>
