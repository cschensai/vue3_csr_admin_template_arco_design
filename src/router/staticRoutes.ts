import { FP_SYSTEM_NAME_DEFAULT } from '~/config/constant'

/**
 * 路由菜单：约定式路由和pages下的文件名和嵌套层级保持一致
 */
export const INIT_ROUTER = [{
  meta: { locale: FP_SYSTEM_NAME_DEFAULT },
  children: [
    { name: '/', meta: { locale: '首页', hideChildrenInMenu: false, hideInMenu: true } },
  ],
}]

export const DEVELOPMENT_ROUTES = [{
  name: '/user',
  meta: { locale: '用户管理中心' },
  children: [
    {
      name: '/user/manage',
      meta: { locale: '用户管理' },
      children: [
        {
          name: '/user/manage/anonymousUserList',
          meta: { locale: '匿名用户列表' },
        },
        {
          name: '/user/manage/normalMemberList',
          meta: { locale: '普通会员列表' },
        },
        {
          name: '/user/manage/proMemberList',
          meta: { locale: 'PRO会员列表' },
        },
        {
          name: '/user/manage/memberChangeRecord',
          meta: { locale: '会员切换记录' },
        },
      ],
    },

  ],
}]
