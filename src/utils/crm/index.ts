/** 获取用户状态标签 */
export function getUserStatusLabel(status?: 0 | 1): string {
  return status === 1 ? 'userStatus.normal' : 'userStatus.disabled'
}

/** 获取用户状态颜色 */
export function getUserStatusColor(status?: 0 | 1): 'green' | 'red' {
  return status === 1 ? 'green' : 'red'
}
