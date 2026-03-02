import type { UseFetchOptions } from '@vueuse/core'

export interface SecurityUserInfo {
  authority?: string
  authorityEnum?: string
  /** 创建时间 */
  createdTime?: string
  /** 创建人id */
  createdUser?: string
  /** 是否启用 */
  enabled?: boolean
  /** 主键id */
  id?: string
  /** 用户姓名 */
  name?: string
  /** 表基础字段(备注信息) */
  notes?: string
  /** 手机号 */
  phone?: string
  /** 当前登录人绑定的菜单code（包括用户和角色） */
  powerCodes?: string[]
  /** 租户id */
  tenantId?: string
  /** 修改时间 */
  updatedTime?: string
  /** 修改人id */
  updatedUser?: string
  /** 有效日期 */
  validDate?: string
}

export interface GeRenXinXiXiaXiuGaiMiMa {
  /** 原密码 */
  currentPassword?: string
  /** 新密码 */
  newPassword?: string
}

const base = import.meta.env.VITE_AUTH_API_URL

/** 默认重置密码(只需要输入新密码) */
export function authChangePasswordDefaultRest(data: GeRenXinXiXiaXiuGaiMiMa, useFetchOptions?: UseFetchOptions) {
  return usePost<string>(`${base}/api/auth/changePassword/defaultRest`, data, useFetchOptions)
}

/** 获取当前登录人 */
export function authCurrentUser(data?: any, useFetchOptions?: UseFetchOptions) {
  return useGet<SecurityUserInfo>(`${base}/api/auth/currentUser`, data, useFetchOptions)
}
