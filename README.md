## 本地开发

- "dev:static": "VITE_USE_STATIC=true vite --host 0.0.0.0 --open"
  - 使用本地开发模式的逻辑，和后端接口层面存在逻辑拦截（如路由代码写死、权限逻辑拦截，可以使用该脚本命令）

- "dev:request": "vite --host 0.0.0.0 --open"
  - 使用本地开发模式的逻辑，和后端接口层面不存在逻辑拦截（如接口、权限已配置好了，可以使用该脚本命令）

## 规范

### 命名规范

> 路由文件: 一级菜单目录（小驼峰）/.../页面内容（小驼峰）.vue
> 组件文件：components/组件目录（大驼峰）/index.vue

### i18n

- 单文件使用 import { t } from '~/locale' 导入使用.

### 搜索头

- 搜索条件 头部 UI 规范 （ 统一 ）可以参照ProMemberSearchBox.vue 实现 (每个搜索条件块定宽340px ( label 100px, 溢出... + 输入控件240px ) 配合 a-space 折行)
- 搜索条件组件 可以使用 defineModel 透传双向绑定。外部使用更方便。
- 搜索初始化值约定为undefined,( 字符串, 数字 ) 特殊的除外, undefined在请求里会被过滤掉.

### 表格 RichTable

- 统一使用 RichTable ( 含自定义展示表头(列)功能 )
- 表头锁定 : 首列, 操作列
- 表头属性 columns 的对象, 值都要求包含有 dataIndex , 这个值会作为列设置的筛选的key
- slot extra参数
- 表格交互规则: 搜索时 需要 固化搜索条件,分页和排序会在此参数基础上进行,

### 侧边抽屉 使用RichDrawer （ 统一 ）

### model弹窗 使用RichModal（ 统一 ）

### 会员标识类名

- pro会员 统一使用css类名 : common-pro-member
- 积分会员 统一使用css类名 : common-point-member

### 约定式路由

- 开发时候侧边菜单栏是由 staticRoutes 文件控制, 生产时由接口返回值控制
- staticRoutes的路径 要与 约定式路由 匹配. 才能正常跳转.
  - 约定式路由是真实路由,
  - staticRoutes侧边栏信息的路由是点击跳转路由.
- /page目录下的组件默认会生成路由指向其组件 , 'src/pages/\*\*/components'下的会被排除, 可以放页面组件 拆分出来的组件.

### 尽量不更改 page下的页面组件名称

- 修改page下的页面组件名称时. 要考虑路由权限问题. 权限和路由是绑定的 路由由文件名生成的 ,既改页面组件名称 也要修改对应后台权限相关路由。
