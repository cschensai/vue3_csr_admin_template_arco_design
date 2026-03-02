import { createI18n } from 'vue-i18n'
import Cookies from 'js-cookie'
import enUS from './en-US'
import zhCN from './zh-CN'
import cnImg from '~/assets/ZH.png'
import enImg from '~/assets/GB.png'

export const LOCALE_OPTIONS = [
  { label: '中文', value: 'zh-CN', icon: cnImg },
  { label: 'English', value: 'en-US', icon: enImg },
]

// import { getTranslate } from './api/_user'
// const localUS = enUS
// const localZH = zhCN
// const dbUS = {}
// const dbZH = {}
// const { data } = await getTranslate({
//   code: 'WMS_PAGE_TRANSLATE',
// })
// const list = data.value || []
// list.forEach((item) => {
//   item.fieldDetailList.forEach((element) => {
//     if (element.language === 'en-US')
//       dbUS[item.fieldKey] = element.translationValue

//     if (element.language === 'zh-CN')
//       dbZH[item.fieldKey] = element.translationValue
//   })
// })

let lang = Cookies.get('arco-locale', { domain: import.meta.env.VITE_BASE_URL })

if (!lang) {
  lang = import.meta.env.MODE === 'development' ? 'zh-CN' : 'en-US'
  Cookies.set('arco-locale', lang, { domain: import.meta.env.VITE_BASE_URL, expires: 365 * 3 })
}

export const i18n = createI18n({
  locale: lang,
  fallbackLocale: lang,
  legacy: false,
  allowComposition: true,
  messages: {
    'en-US': enUS,
    'zh-CN': zhCN,
  },
})
export const t = i18n.global.t
