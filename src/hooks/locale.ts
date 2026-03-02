import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Message } from '@arco-design/web-vue'
import Cookies from 'js-cookie'
import zhCN from '@arco-design/web-vue/es/locale/lang/zh-cn'
import enUS from '@arco-design/web-vue/es/locale/lang/en-us'

export default function useLocale() {
  const locales = {
    'zh-CN': zhCN,
    'en-US': enUS,
  }
  const i18 = useI18n()
  const currentLocale = computed(() => {
    return i18.locale.value
  })
  const localeComponents = computed(() => {
    return locales[i18.locale.value] || enUS
  })
  const changeLocale = (value: string) => {
    if (i18.locale.value === value)
      return

    // localStorage.setItem('arco-locale', value)
    Cookies.set('arco-locale', value, { domain: import.meta.env.VITE_BASE_URL, expires: 365 * 3 })
    Message.success(i18.t('navbar.action.locale'))
    // return;
    location.reload()
  }
  return {
    currentLocale,
    changeLocale,
    localeComponents,
  }
}
