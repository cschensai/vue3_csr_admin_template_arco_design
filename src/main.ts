import { createPinia } from 'pinia'
import App from './App.vue'
import { setupRouter } from './router'
import './assets/iconfont/iconfont.css'

import '@unocss/reset/tailwind-compat.css'
import 'uno.css'
import '~/assets/less/main.less'

import isPermission from './directive/isPermission'
import { i18n } from './locale'

async function setupApp() {
  const app = createApp(App)
  const pinia = createPinia()
  app.use(pinia)
  app.directive('isPermission', isPermission)

  app.use(i18n)
  await setupRouter(app)

  app.mount('#app')
}

setupApp()
