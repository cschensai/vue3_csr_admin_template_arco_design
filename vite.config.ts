import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import Vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import AutoImport from 'unplugin-auto-import/vite'
import { ArcoResolver } from 'unplugin-vue-components/resolvers'
import VueRouter from 'unplugin-vue-router/vite'
import { VueRouterAutoImports } from 'unplugin-vue-router'

import { vitePluginForArco } from '@arco-plugins/vite-vue'
import UnoCSS from 'unocss/vite'

export default defineConfig(({ mode }) => {
  // 获取环境变量
  const envObj = loadEnv(mode, process.cwd())
  return {
    resolve: {
      alias: {
        '~/': `${path.resolve(__dirname, 'src')}/`,
      },
    },
    // 本地运行配置，及反向代理配置
    server: {
      host: '0.0.0.0',
      port: 9000,
      open: true,
      proxy: {
        '/admin': {
          target: envObj.VITE_CRM_PIM_BASE_URL,
          changeOrigin: true,
        },
      },
    },
    css: {
      // css预处理器
      preprocessorOptions: {
        less: {
          charset: false,
          additionalData: '@import "./src/assets/less/variables.less";',
          modifyVars: {
            'primary-6': '#0A65DB',
            // 'primary-5': '#0A65DB',
            // 'primary-7': '#0A65DB',
            // 'primary-3': '#86909C',
            'link-6': '#0A65DB',
          },
        },
      },
    },
    plugins: [
      // https://github.com/posva/unplugin-vue-router
      VueRouter({
        exclude: ['**/components/**'],
      }),

      // ⚠️ Vue must be placed after VueRouter()
      Vue(),

      // https://github.com/antfu/unplugin-auto-import
      AutoImport({
        imports: [
          'vue',
          'pinia',
          '@vueuse/core',
          VueRouterAutoImports,
          {
            // add any other imports you were relying on
            'vue-router/auto': ['useLink'],
          },
        ],
        resolvers: [ArcoResolver()],
        dts: true,
        dirs: ['./src/hooks', './src/stores'],
        vueTemplate: true,
      }),

      // https://github.com/antfu/vite-plugin-components
      Components({
        resolvers: [ArcoResolver({ resolveIcons: true })],
        dts: true,
        dirs: ['src/components', 'src/pages/**/components', 'src/layouts'],
      }),

      vitePluginForArco({
        style: true,
      }),

      // https://github.com/antfu/unocss
      // see uno.config.ts for config
      UnoCSS(),
    ],
    build: {
      // 为了适配nginx上的处理
      // assetsDir: "static",
      rollupOptions: {
        output: {
          entryFileNames: 'js/[name]-[hash].js',
          chunkFileNames: 'js/[name]-[hash].js',
          assetFileNames: (assetInfo) => {
            const extType = assetInfo.name.split('.').pop()
            if (/css/i.test(extType)) {
              return 'css/[name]-[hash].[ext]'
            }
            if (/(png|jpe?g|gif|svg|webp|avif)/i.test(extType)) {
              return 'img/[name]-[hash].[ext]'
            }
            if (/(woff2?|eot|ttf|otf)/i.test(extType)) {
              return 'font/[name]-[hash].[ext]'
            }
            return 'assets/[name]-[hash].[ext]'
          },
          // manualChunks: {
          //   codemirror: [
          //     // Split CodeMirror code.
          //     "vue-codemirror6",
          //   ],
          //   "codemirror-lang": ["@codemirror/lang-html"],
          // },
        },
      },
    },
  }
})
