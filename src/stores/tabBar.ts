import type { RouteLocationNormalizedLoaded } from 'vue-router'

export interface ITab {
  name: string
  title: string
}

export const useTabBarStore = defineStore('tabBar', () => {
  const visible = ref(true)
  const routePageInfo = reactive<PageInfo>({})

  /**
   * 默认 allTab 的值会在获取菜单后通过 setAllTab 赋值，默认为
   * route.name: route.meta.locale
   * 如果对应的tab名不想跟菜单的名字保持一样，可以在这里进行覆盖
   */
  const allTab = ref<Record<string, string>>({
    '/': '首页',
    'tenantManage': '租户管理',
    'userManage': '用户管理',
    'roleManage': '角色管理',
  })

  const curTab = ref('')
  const pervTab = ref('')
  const cacheTabs = ref<ITab[]>([])
  const cacheRoutes = ref<any>({})

  function setAllTab(tabs: Record<string, string>) {
    allTab.value = Object.assign({}, tabs, allTab.value)
  }

  function setBarVisible(tabBarVisible: boolean) {
    visible.value = tabBarVisible
  }

  function setCurTab(route: RouteLocationNormalizedLoaded) {
    const name = route.name as string
    const query = route.query
    let routeKey = name
    let tabTitle = ''
    if (Object.keys(query).includes('title'))
      tabTitle = query.title
    else
      tabTitle = allTab.value[name]

    if (Object.keys(query).includes('id') && name.toLowerCase().includes('-detail')) {
      routeKey = routeKey + query.id
      const matchOne = cacheTabs.value.filter(item => item.name === routeKey)
      if (matchOne.length) {
        curTab.value = matchOne[0].name
        return
      }
    }
    if (Object.keys(query).includes('t') && name.toLowerCase().includes('-detail')) {
      routeKey = `${routeKey}-${query.t}`
    }
    else if (!Object.keys(query).includes('t') && name.toLowerCase().includes('-detail')) {
      curTab.value = routeKey
      return false
    }
    else {
      routeKey = name
      curTab.value = routeKey
    }

    if (!Object.keys(allTab.value).includes(name))
      return

    const index = cacheTabs.value.findIndex(item => item.name === routeKey)
    if (index === -1) {
      if (name.toLowerCase().includes('-detail')) {
        const fullname = setSameName(tabTitle)
        cacheTabs.value.push({ name: routeKey, title: fullname })
      }
      else {
        cacheTabs.value.push({ name: routeKey, title: tabTitle })
      }
    }
    // else {
    //   if (Object.keys(query).includes('stockId') && cacheTabs.value.findIndex(item => item.title === tabTitle) === -1)
    //     cacheTabs.value.push({ name: routeKey, title: tabTitle })
    // }
    curTab.value = routeKey
    cacheRoutes.value[routeKey] = { ...route }
    return true

    // const name = route.name as string
    // curTab.value = name
    // if (!Object.keys(allTab.value).includes(name))
    //   return
    // const index = cacheTabs.value.findIndex(item => item.name === name)
    // if (index === -1)
    //   cacheTabs.value.push({ name, title: allTab.value[name] })
    // cacheRoutes.value[name] = { ...route }
  }

  function setSameName(name: string, num: number = 0) {
    const fullname = name + (num ? `_${num}` : '')
    const matchOne = cacheTabs.value.filter(item => item.title === fullname)
    if (matchOne && matchOne.length)
      return setSameName(name, (num / 1) + 1)

    else
      return fullname
  }
  function deleteTab(name: string, targetPath?: string) {
    if (cacheTabs.value.length === 1)
      return

    if (!name)
      name = curTab.value

    // const barList = cacheTabs.value.filter((item) => {
    //   const tmpName = item.name.toLowerCase()
    //   return tmpName.includes('task')
    // })

    const index = cacheTabs.value.findIndex(item => item.name === name)

    if (name === curTab.value) {
      if (!targetPath) {
        if (cacheTabs.value.length > 1)
          curTab.value = (cacheTabs.value[index + 1] || cacheTabs.value[index - 1]).name

        else
          curTab.value = pervTab.value
      }
      else {
        curTab.value = targetPath
      }
    }

    if (index > -1) {
      const index1 = cacheTabs.value.findIndex(item => item.name === name)
      cacheTabs.value.splice(index1, 1)
      if (Object.keys(routePageInfo).includes(name))
        delete routePageInfo[name]
    }

    // const index = cacheTabs.value.findIndex(item => item.name === name)

    // if (name === curTab.value)
    //   curTab.value = (cacheTabs.value[index + 1] || cacheTabs.value[index - 1]).name

    // if (index > -1)
    //   cacheTabs.value.splice(index, 1)
  }

  function deleteOthersTab(item: any) {
    if (cacheTabs.value.length === 1)
      return

    curTab.value = item.name

    cacheTabs.value = [item]
  }

  function deleteRightsizeTab(name: string, index: any) {
    if (cacheTabs.value.length === 1)
      return

    curTab.value = name
    cacheTabs.value.splice(index + 1)
  }

  return { visible, curTab, pervTab, cacheTabs, cacheRoutes, setAllTab, setCurTab, deleteTab, deleteRightsizeTab, deleteOthersTab, setBarVisible }
})
