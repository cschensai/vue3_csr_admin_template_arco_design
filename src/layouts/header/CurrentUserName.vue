<script setup lang="ts">
const props = defineProps({
  userName: {
    type: String,
    default: '',
  },
  tenantName: {
    type: String,
    default: '',
  },
  isDropdown: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="display-flex">
    <div class="user-avatar" :class="props.isDropdown ? 'user-avatar-large' : 'user-avatar-middle'">
      {{ props.userName ? props.userName[0] : 'H' }}
    </div>
    <div class="display-flex current-user-info">
      <div class="font-weight-600 height-22 line-height-22">
        {{ props.userName ? (props.userName.length > 4 && !props.isDropdown ? `${props.userName.substring(0, 4)}...` : props.userName) : '小好' }}
      </div>
      <div v-if="props.isDropdown" class="color-868686 line-height-22">
        {{ props.tenantName ? (props.tenantName.length > 12 ? `${props.tenantName.substring(0, 12)}...` : props.tenantName) : '好达威集团' }}
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.current-user-info {
  flex-direction: column;
  justify-content: center;
}
.user-avatar {
  border-radius: 50%;
  background-color: #0a65db;
  color: white;
  text-align: center;
}
.user-avatar-large {
  width: 40px;
  height: 40px;
  line-height: 40px;
  margin-right: 12px;
}
.user-avatar-middle {
  width: 28px;
  height: 28px;
  line-height: 28px;
  margin-right: 8px;
}
</style>
