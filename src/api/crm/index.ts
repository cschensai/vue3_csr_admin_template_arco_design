import type { UseFetchOptions } from '@vueuse/core'

// ==================== 匿名用户相关 ====================
/** 匿名用户分页查询接口 */
export function getAnonymousUserList(data: any, useFetchOptions?: UseFetchOptions) {
  return usePost<any>(`/admin/guest/list`, data, useFetchOptions)
}

// ==================== 普通会员相关 ====================
/** 获取普通会员列表 */
export function getNormalMemberList(data: any, useFetchOptions?: UseFetchOptions) {
  return usePost<any>(`/admin/point/member/list`, data, useFetchOptions)
}

/** 积分会员详情 */
export function getNormalMemberDetail(data: any, useFetchOptions?: UseFetchOptions) {
  return useGet<any>(`/admin/point/member/detail`, data, useFetchOptions)
}

/** 积分明细列表 */
export function getPointsDetail(data: any, useFetchOptions?: UseFetchOptions) {
  return usePost<any>(`/admin/point/list`, data, useFetchOptions)
}

/** 批量赠送积分 */
export function sendPoints(data: any, useFetchOptions?: UseFetchOptions) {
  return usePost<any>(`/admin/point/member/give`, data, useFetchOptions)
}

// ==================== Pro会员相关 ====================
/** 会员列表查询 */
export function getProAccountPageList(data: any, useFetchOptions?: UseFetchOptions) {
  return usePost<any>(`/admin/pro/getProAccountPageList`, data, useFetchOptions)
}

/** 会员详情查询 */
export function getProAccountDetail(data: any, useFetchOptions?: UseFetchOptions) {
  return useGet<any>(`/admin/pro/proAccountDetail`, data, useFetchOptions)
}

/** 会员等级变更记录查询 */
export function getConvertedProAccountList(data: any, useFetchOptions?: UseFetchOptions) {
  return usePost<any>(`/admin/pro/getConvertedProAccountList`, data, useFetchOptions)
}
