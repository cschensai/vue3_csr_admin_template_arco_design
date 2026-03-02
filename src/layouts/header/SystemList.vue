<script setup lang="ts">
import { Message } from '@arco-design/web-vue'
import { useI18n } from 'vue-i18n'
import { sysMenuFindAll } from '~/api/sysMenu'
import nodataImg from '~/assets/nodata.png'

const systemList = reactive<any>([])
const spinVisible = ref(false)
const { t } = useI18n()
onMounted(() => {
  getSysMenuFindAll()
})

async function getSysMenuFindAll() {
  spinVisible.value = true
  const { data } = await sysMenuFindAll({ sysChoose: true })
  spinVisible.value = false
  if (!data.value)
    return
  data.value.forEach((e: any) => {
    systemList.push({
      name: e.menuName,
      icon: e.icon,
      powerCode: e.powerCode,
      routeUrl: e.routeUrl,
    })
  })
}

function gotoSystem(routeUrl) {
  if (!routeUrl) {
    Message.warning(t('systemList.settingPermission'))
    return
  }
  window.open(routeUrl, '_blank')
}
</script>

<template>
  <div class="system-tooltip" style="max-height: 400px; overflow-y: auto">
    <div v-if="systemList.length" class="system-list">
      <div v-for="(item, index) in systemList" :key="index" class="system-item" @click="gotoSystem(item.routeUrl)">
        <img :src="item.icon" class="item-img">
        <div class="item-name">
          {{ item.name }}
        </div>
      </div>
    </div>
    <div v-if="!systemList.length" class="no-system">
      <img :src="nodataImg" class="no-system-img">
      <div class="no-system-tip" v-html="$t('systemList.noPermission')" />
    </div>
    <a-spin v-if="spinVisible" :loading="true" :size="26" class="system-list-spin" />
  </div>
</template>

<style scoped lang="less">
.system-tooltip {
  width: 350px;
  min-height: 330px;
  position: relative;

  .system-list {
    display: flex;
    flex-wrap: wrap;

    .system-item {
      width: 110px;
      height: 110px;
      cursor: pointer;
      padding-top: 10px;
      border-radius: 6px;

      .item-img {
        width: 50px;
        height: 50px;
        margin: 0 auto;
      }

      .item-name {
        text-align: center;
        font-weight: 500;
        font-size: 14px;
        line-height: 22px;
      }
    }
  }
}

.system-item:hover {
  background-color: #f2f3f5;

  .item-name {
    color: #0a65db;
  }
}

.no-system {
  width: 100%;
  height: 100%;
  padding-top: 20px;

  .no-system-img {
    width: 200px;
    height: 200px;
    margin: 0 auto;
  }

  .no-system-tip {
    width: 100%;
    text-align: center;
  }
}

.system-list-spin {
  width: 362px;
  height: 354px;
  position: absolute;
  left: -16px;
  top: -12px;
  text-align: center;
  line-height: 354px;
  z-index: 666666;
}

:deep(.system-list-spin .arco-spin-icon) {
  background-color: rgba(183, 183, 183, 0.6);
}
</style>
