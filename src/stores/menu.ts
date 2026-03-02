import type { IMenuRoute } from '~/api/_user'
import { authCurrentUser } from '~/api/auth'
import { sysMenuFindAllByUser } from '~/api/sysMenu'
import { DEVELOPMENT_ROUTES, INIT_ROUTER } from '~/router/staticRoutes'
import { FP_SYSTEM_CODE, FP_SYSTEM_NAME_DEFAULT } from '~/config/constant'

export const useMenuStore = defineStore('menu', () => {
  const local = reactive([INIT_ROUTER[0]])

  const menuPowerCodes = reactive([])
  const permissionPowerCodes = reactive([])

  const all = reactive([])
  const list = reactive([])

  const currentUserObj = ref({})
  const currentUserName = ref('')
  const currentUserAuthority = ref('')
  const currentUserTenantName = ref('')
  const systemName = ref('')

  function getAuthCurrentUserPromise() {
    return new Promise((resolve) => {
      authCurrentUser().then((res) => {
        resolve(res.data)
      })
    })
  }
  function getSysMenuFindAllByUserPromise() {
    return new Promise((resolve) => {
      const params = {
        type: 1,
        bookmarkFlg: 0,
        sysCode: FP_SYSTEM_CODE,
      }
      sysMenuFindAllByUser(params).then((res) => {
        resolve(res.data)
      })
    })
  }

  async function getAuthConfig() {
    if (all.length)
      return
    // cs-log
    if (import.meta.env.VITE_USE_STATIC === 'true') {
      DEVELOPMENT_ROUTES.forEach((e) => {
        local[0].children.push(e)
      })
      setAllAndList()
    }
    await Promise.all([getAuthCurrentUserPromise(), getSysMenuFindAllByUserPromise()]).then((arr) => {
      if (!arr[0].value || !arr[1].value)
        return
      const data1 = arr[0].value
      const data2 = arr[1].value
      systemName.value = data2?.[0]?.menuName || FP_SYSTEM_NAME_DEFAULT
      if (systemName.value)
        document.title = systemName.value

      setPermissionPowerCodes(data1.powerCodes)
      currentUserObj.value = data1
      currentUserName.value = data1.name
      currentUserTenantName.value = data1.tenantName
      currentUserAuthority.value = data1.authority
      // cs-log
      if (import.meta.env.VITE_USE_STATIC === 'true')
        return

      if (currentUserAuthority.value === 'SYS_ADMIN' || !data2.length || !data2[0].childList || !data2[0].childList.length) {
        setAllAndList()
        return
      }
      recursionSetLocalNew(data2[0].childList)
      data2[0].childList.forEach((e) => {
        local[0].children.push(e)
      })
      setAllAndList()
    })
  }

  function setAllAndList() {
    all.length = 0
    list.length = 0
    setMenuAll()
    const listArr = setMenuList()
    listArr.forEach((e) => {
      list.push(e)
    })
  }

  function setPermissionPowerCodes(powerCodeArr) {
    permissionPowerCodes.length = 0
    powerCodeArr.forEach((e) => {
      permissionPowerCodes.push(e)
    })
  }

  function setMenuAll() {
    const traverse = (item: IMenuRoute) => {
      if (item.children)
        item.children.forEach(traverse)

      if (item.name)
        all.push(item)
    }
    local.forEach(traverse)
    all.sort((a, b) => (a.meta.order || 0) - (b.meta.order || 0))
  }

  function setMenuList() {
    let res: IMenuRoute[] = local
    if (!res?.length)
      return []
    res = res[0].children!
    res.sort((a, b) => (a.meta.order || 0) - (b.meta.order || 0))
    const traverse = (routes: IMenuRoute[], layer: number) => {
      if (!routes)
        return null

      const collector: any = routes.map((element) => {
        if (element.meta?.hideInMenu === true)
          return null

        // leaf node
        if (element.meta?.hideChildrenInMenu || !element.children?.length) {
          element.children = []
          return element
        }

        // route filter hideInMenu true
        element.children = element.children.filter(x => x.meta?.hideInMenu !== true)
        // Associated child node
        const subItem = traverse(element.children, layer + 1)

        if (subItem.length) {
          element.children = subItem
          return element
        }
        // the else logic
        if (layer >= 1) {
          element.children = subItem
          return element
        }

        if (element.meta?.hideInMenu === false)
          return element

        return null
      })
      return collector.filter(Boolean)
    }
    return traverse(res, 0)
  }

  const visible = ref(true)

  function recursionSetLocalNew(mapArr) {
    mapArr.forEach((e) => {
      Object.assign(e, {
        name: e.routeUrl,
        meta: {
          icon: e.icon,
          locale: e.menuName,
          order: e.sort,
          hideInMenu: e.hideInMenu,
        },
        children: e.childList || [],
      })
      if (e.children.length)
        recursionSetLocalNew(e.children)
    })
  }

  function setMenuVisible(sideMenuVisible: boolean) {
    visible.value = sideMenuVisible
  }

  return { visible, systemName, all, list, setMenuVisible, menuPowerCodes, currentUserName, getAuthConfig, permissionPowerCodes, setPermissionPowerCodes, currentUserAuthority, currentUserTenantName, currentUserObj }
})
