type VAl_TYPE = string | number | null | undefined | typeof Number.NaN

// 判断是否值为空
export function isEmptyVal(val: VAl_TYPE) {
  if (val === null || val === undefined || Number.isNaN(val))
    return true
  if (typeof val === 'string' && !val.trim())
    return true
  return false
}

// 兼容空值
export function formatEmptyVal(val: VAl_TYPE, defaultEmptyVal = '-') {
  if (isEmptyVal(val))
    return defaultEmptyVal
  return val
}

export function getShowPrice(price?: number, currency?: string) {
  return isEmptyVal(price) ? '-' : (isEmptyVal(currency) ? `${price}` : `${currency} ${price}`)
}
// 获取表格非隐藏列
export function getTableActiveColumns(columns: any[]) {
  return columns.filter((item: any) => !item.hidden)
}
