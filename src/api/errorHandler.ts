import { Message } from '@arco-design/web-vue'
import { logout } from '~/api/_user'
import { t } from '~/locale'

export enum ApiStatusCode {
  /** 正常响应 */
  SUCCESS = '200',
  NOT_FOUND = '404',
  GENERAL = '599',
  /** 令牌错误（无效），请重新登录 */
  TOKEN_INVALID = '1000',
  /** 令牌过期（失效），请重新登录 */
  TOKEN_EXPIRATION = '1001',
  /** 请修改密码，可跳过 */
  PASSWORD_MODIFY_WARN = '1002',
  /** 请修改密码，强制 */
  PASSWORD_MODIFY_ERROR = '1003',
  /** 首次登录，请修改密码 */
  PASSWORD_FIRST_ERROR = '1004',
  /** 无权限访问 */
  RESOURCE_FORBIDDEN = '4003',
  /** 网关访问受限 */
  GATEWAY_FORBIDDEN = '1005',
  /** 网关访问异常，请稍后重试 */
  GATEWAY_ERROR = '1006',
  /** 流控异常 */
  TRAFFIC_CONTROL_ERROR = '1007',
  /** 资源找不到服务 */
  RESOURCE_NOT_FOUND = '1008',
  /** 资源请求超时 */
  FETCH_TIMEOUT = '1009',
  /** 资源响应异常 */
  RESOURCE_RESPONSE_ERROR = '1010',
  /** 该员工已被禁用,无法操作 */
  TENANT_EMPLOYEE_FORBID = '1013',
  /** 该账号被顶下线 */
  SESSION_BE_REPLACED = '1014',
  /** 该账号被踢下线 */
  SESSION_IKICK_OUT = '1015',
  /** 用户未选择公司 */
  NO_CDMPANY_CHOSED = '1020',
  /** 请求未携带公司id */
  CARRY_NO_CDMPANY_ID = '1021',
  /** 用户类型错误，当前类型只允许访问企业业务 */
  ENTERPRISE_BUSINESS_ONLY = '1022',
  /** 用户类型错误，当前类型只允许访问个人业务 */
  PERSONAL_BUSINESS_ONLY = '1023',
  /** 用户登录信息异常，请重新登录 */
  USER_CERTIFICATION_ERROR = '1026',
}

export function handleCodeError(code: string, msg: string) {
  let message = ''
  switch (code) {
    /** 1000 令牌错误（无效），请重新登录 */
    case ApiStatusCode.TOKEN_INVALID:
      message = t('requestError.tokenInvalid')
      setTimeout(() => logout(), 800)
      Message.error(message)
      break
    /** 1001 令牌过期（失效），请重新登录 */
    case ApiStatusCode.TOKEN_EXPIRATION:
      message = t('requestError.tokenExpiration')
      setTimeout(() => logout(), 800)
      Message.error(message)
      break
    case ApiStatusCode.SESSION_BE_REPLACED:
      message = t('requestError.sessionBeReplaced')
      setTimeout(() => logout(), 800)
      Message.error(message)
      break
    case ApiStatusCode.GENERAL:
      message = msg || t('requestError.requestError')
      Message.error(message)
      break
    default:
      message = msg || t('requestError.requestErrorRetry')
      Message.error(message)
      break
  }
}
