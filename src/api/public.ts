/** 店铺列表查询 */
export function getStoreList() {
  return useGet<any>(`/admin/store/list`)
}
