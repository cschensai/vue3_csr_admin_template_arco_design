// 系统名称
export const FP_SYSTEM_NAME_DEFAULT = 'FP中台系统'

// 权限系统标识码（权限系统的菜单编码）
export const FP_SYSTEM_CODE = 'FP_MIDDLE_PLATFROM'

/** 用户状态选项（用于下拉选择） */
export const USER_STATUS_OPTIONS = [
  { label: 'userStatus.normal', value: 1 },
  { label: 'userStatus.disabled', value: 0 },
]

/** 默认的表格列排序配置 */
export const DEFAULT_SORTABLE_CONFIG = {
  sortDirections: ['ascend', 'descend'] as ('ascend' | 'descend')[],
  sorter: true,
}
