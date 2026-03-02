import type { App } from 'vue'
import type { Router } from 'vue-router/auto'
import { createRouter, createWebHistory } from 'vue-router/auto'
import Cookies from 'js-cookie'
import { useMenuStore } from '~/stores/menu'

// 不需要权限检查的公共路由
const PUBLIC_ROUTES = ['/', '/403', '/[...all]']

function setupRouterGuard(router: Router) {
  router.beforeEach(async (to, from, next) => {
    const menuStore = useMenuStore()
    const hasToken = Cookies.get('token', { domain: import.meta.env.VITE_BASE_URL })
    if (!hasToken) {
      const cur_href = location.href
      const isLocalDev = cur_href.includes('localhost') && !cur_href.includes('192.168')
      if (!isLocalDev) {
        const cur_href = location.href
        const target = import.meta.env.VITE_LOGIN_URL
        location.href = `${target}/login?redirect=${cur_href}`
      }
    }

    await menuStore.getAuthConfig()

    const tabBarStore = useTabBarStore()
    tabBarStore.setAllTab((menuStore.all as any[]).reduce((prev, cur: any) => {
      if (cur.name)
        prev[cur.name] = cur.meta.locale
      return prev
    }, {} as any))

    // 特殊页面（首页、403、404）不需要权限检查，直接放行
    if (PUBLIC_ROUTES.includes(to.name)) {
      return next()
    }
    // 获取前端路由表（由 unplugin-vue-router 自动生成）
    const allRouter = router.getRoutes()
    const routerItem = allRouter.find((item: any) => item.name === to.name)

    // 检查前端路由是否存在（排除 [...all] 这个捕获路由）
    const existInFrontendRouter = !!routerItem && to.name !== '/[...all]'
    // 检查后端路由（菜单权限）是否存在
    const existInBackendRouter = menuStore.all.find((menu: any) => menu.name === to.name && !menu.meta.hideInMenu && !menu.children?.length)
    // 如果前端路由不存在，跳转到 404（使用 [...all] 路由）
    if (!existInFrontendRouter) {
      next({ name: '/[...all]' })
      return
    }

    // 如果前端路由存在，但后端路由（权限）不存在，跳转到 403
    if (existInFrontendRouter && !existInBackendRouter) {
      next({ name: '/403' })
      return
    }

    // 路由存在且有权限，正常访问
    next()
  })
}

export async function setupRouter(app: App) {
  const router = createRouter({
    history: createWebHistory(),
    // You don't need to pass the routes anymore,
    // the plugin writes it for you 🤖
  })
  app.use(router)
  setupRouterGuard(router)
  await router.isReady()
}
