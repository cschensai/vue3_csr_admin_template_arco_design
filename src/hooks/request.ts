import { Message } from '@arco-design/web-vue'
import { notNullish } from '@antfu/utils'
import Cookies from 'js-cookie'
import type { MaybeRef, UseFetchOptions, UseFetchReturn } from '@vueuse/core'
import { createFetch, isObject } from '@vueuse/core'
import type { LocationQueryRaw } from 'vue-router'
import { stringifyQuery } from 'vue-router'
import { ApiStatusCode, handleCodeError } from '~/api/errorHandler'
import { t } from '~/locale'

export interface ApiResponse<T> {
  code?: number
  data?: T
  msg?: string
  success?: boolean
}

// 根据环境和url获取base url
function getBaseUrl(url: string) {
  // dev 处理
  if (import.meta.env.MODE === 'development') {
    return ''
  }
  // 生产处理
  // 为了预防以后其它接口的前缀不同，这里统一处理
  if (url.startsWith('/admin')) {
    return import.meta.env.VITE_CRM_PIM_BASE_URL
  }
  return ''
}
// fetch 方法
const useRequest = createFetch({
  options: {
    beforeFetch({ options, url }) {
      const language = Cookies.get('arco-locale', { domain: import.meta.env.VITE_BASE_URL }) || 'en-US'
      const token = Cookies.get('token', { domain: import.meta.env.VITE_BASE_URL }) || ''
      options.headers = {
        ...options.headers,
        'Authorization': token,
        'x-translate': language,
      }
      return { options, url: `${getBaseUrl(url)}${url}` }
    },
    async afterFetch({ data, response }) {
      if (data?.code) {
        data.code = String(data.code)
      }
      // 判断响应是否是json
      const isJson = await response.headers.get('Content-Type')?.includes('application/json')
      let code = null

      if (isJson) {
        if (!data || data.size < 3000) { // 这里size是随便写的 如果是错误消息转的blob会很短 为了兼容消息提示
          const text = await data.text()
          const json = JSON.parse(text)
          handleCodeError(String(json.code), json.msg)
          data = null
        }
        else {
          code = data.code

          /** 1002 请修改密码，可跳过 */
          /** 1003 请修改密码，强制 */
          /** 1004 首次登录，请修改密码 */
          if (['1002', '1003', '1004'].includes(code)) {
            data = notNullish(data.data) ? { ...data.data, code } : { code }
          }
          else if (code === ApiStatusCode.SUCCESS) {
            data = notNullish(data.data) ? data.data : {}
          }
          else {
            handleCodeError(code, data.msg)
            data = null
          }
        }
      }
      return { data, response, code }
    },
    onFetchError({ data, error }) {
      console.error('onFetchError: ', data, error?.name, error?.message)
      if (error?.name !== 'AbortError')
        Message.error(t('requestError.networkError'))
      data = undefined
      return { data, error }
    },
  },
  fetchOptions: { mode: 'cors' },
})

/**
 * 封装 get 请求
 * @param url 请求地址
 * @param query 请求参数
 */

export function useGet<T>(
  url: MaybeRef<string>,
  query?: MaybeRef<unknown>,
  useFetchOptions?: UseFetchOptions,
): UseFetchReturn<ApiResponse<T>['data']> {
  const _url = computed(() => {
    const _url = unref(url)
    const _query = unref(query)
    const queryString = (isObject(_query) ? stringifyQuery(_query as LocationQueryRaw) : _query) || ''
    return `${_url}${queryString ? '?' : ''}${queryString}`
  })
  if (!useFetchOptions || !useFetchOptions.isFile)
    return useRequest<T>(_url, useFetchOptions || {}).json()
  else
    return useRequest<T>(_url, useFetchOptions || {}).blob()
}

/**
 * 封装 post 请求
 * @param url 请求地址
 * @param payload 请求参数
 */
export function usePost<T>(
  url: MaybeRef<string>,
  payload?: MaybeRef<unknown>,
  useFetchOptions?: UseFetchOptions,
): UseFetchReturn<ApiResponse<T>['data']> {
  if (!useFetchOptions || !useFetchOptions.isFile)
    return useRequest<T>(url, useFetchOptions || {}).post(payload).json()
  else
    return useRequest<T>(url, useFetchOptions || {}).post(payload).blob()
}

/**
 * 封装 put 请求
 * @param url 请求地址
 * @param payload 请求参数
 */
export function usePut<T>(
  url: MaybeRef<string>,
  payload?: MaybeRef<unknown>,
  useFetchOptions?: UseFetchOptions,
): UseFetchReturn<ApiResponse<T>['data']> {
  return useRequest<T>(url, useFetchOptions || {}).put(payload).json()
}

/**
 * 封装 delete 请求
 * @param url 请求地址
 * @param payload 请求参数
 */
export function useDelete<T>(
  url: MaybeRef<string>,
  payload?: MaybeRef<unknown>,
  useFetchOptions?: UseFetchOptions,
): UseFetchReturn<ApiResponse<T>['data']> {
  return useRequest<T>(url, useFetchOptions || {}).delete(payload).json()
}
