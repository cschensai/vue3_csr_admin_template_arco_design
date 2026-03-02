import Cookies from 'js-cookie'

export interface IMenuRoute {
  children?: IMenuRoute[]
  id?: number
  meta: IMeta
  name?: string
  path?: string
  query?: string
  redirect?: string
}

export interface IMeta {
  hideInMenu?: boolean
  hideChildrenInMenu?: boolean
  icon?: string
  locale: string
  menuType?: number
  order?: number
  requiresAuth?: boolean
}

export function logout() {
  // localStorage.clear()
  Cookies.remove('token', { path: '', domain: import.meta.env.VITE_BASE_URL, secure: true })
  const cur_href = location.href
  if (cur_href.includes('localhost') || cur_href.includes('192.168'))
    return

  const target = import.meta.env.VITE_LOGIN_URL
  location.href = `${target}/login?redirect=${cur_href}`
}
