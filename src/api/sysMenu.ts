import type { UseFetchOptions } from '@vueuse/core'

const base = import.meta.env.VITE_AUTH_API_URL

/** 权限菜单管理列表-根据租户隔离 */
export function sysMenuFindAll(data: {
  // 是否为页签 0-否 1-是
  bookmarkFlg?: boolean
  // 创建人id
  createdUser?: string
  // 图标url
  icon?: string
  // 菜单名称
  menuName?: string
  // 表基础字段(备注信息)
  notes?: string
  // 父菜单id
  parentId?: string
  // 权限编码
  powerCode?: string
  // 前端菜单url
  routeUrl?: string
  // 排序值(层级类的排序）默认值0
  sort?: number
  // 树形深度（默认1)
  treeHigh?: number
  // 0是系统,1是菜单,2是按钮,3接口（默认值0系统)
  type?: number
  // 修改时间
  updatedTime?: string
  // 修改人id
  updatedUser?: string
  deleteStatus?: boolean
  id?: string
  pkId?: string
  tenantId?: string
}, useFetchOptions?: UseFetchOptions) {
  return useGet<any>(`${base}/api/SysMenu/findAll`, data, useFetchOptions)
}

/** 权限菜单列表-根据用户隔离 */
export function sysMenuFindAllByUser(data: {
  // 是否为页签 0-否 1-是
  bookmarkFlg?: boolean
  // 创建人id
  createdUser?: string
  // 图标url
  icon?: string
  // 菜单名称
  menuName?: string
  // 表基础字段(备注信息)
  notes?: string
  // 父菜单id
  parentId?: string
  // 权限编码
  powerCode?: string
  // 前端菜单url
  routeUrl?: string
  // 排序值(层级类的排序）默认值0
  sort?: number
  // 树形深度（默认1)
  treeHigh?: number
  // 0是系统,1是菜单,2是按钮,3接口（默认值0系统)
  type?: number
  // 修改时间
  updatedTime?: string
  // 修改人id
  updatedUser?: string
  deleteStatus?: boolean
  id?: string
  pkId?: string
  tenantId?: string
}, useFetchOptions?: UseFetchOptions) {
  return useGet<any>(`${base}/api/SysMenu/findAll/byUser`, data, useFetchOptions)
}
