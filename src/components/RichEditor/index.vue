<script setup>
import { ref } from 'vue'
import Editor from '@tinymce/tinymce-vue'

// 引入方式引入node_modules里的tinymce相关文件文件
import tinymce from 'tinymce/tinymce' // tinymce默认hidden，不引入则不显示编辑器
import 'tinymce/themes/silver'
import 'tinymce/icons/default'
import 'tinymce/models/dom'
import 'tinymce/skins/ui/oxide/skin.css'
import 'tinymce/skins/ui/oxide/content.css'

// 按需导入插件（仅导入实际存在的插件）
import 'tinymce/plugins/anchor' // 锚点插件：插入和编辑页面锚点（用于页面内跳转）
import 'tinymce/plugins/autolink' // 自动链接插件：自动将输入的 URL 和邮箱地址转换为链接
import 'tinymce/plugins/code' // 代码视图插件：查看和编辑 HTML 源代码
import 'tinymce/plugins/image' // 图片插件：插入、编辑图片，支持图片上传和调整大小
import 'tinymce/plugins/link' // 链接插件：插入和编辑超链接
import 'tinymce/plugins/lists' // 列表插件：创建有序列表和无序列表
import 'tinymce/plugins/searchreplace' // 查找替换插件：在编辑器中查找和替换文本
import 'tinymce/plugins/table' // 表格插件：插入和编辑表格，支持合并单元格、调整行列等
import 'tinymce/plugins/visualblocks' // 可视化块插件：显示块级元素的边框（如 div、p 等），便于编辑
import 'tinymce/plugins/wordcount' // 字数统计插件：统计字符数和字数

const props = defineProps({
  height: {
    type: Number,
    default: 500,
  },
  isShowStatusbar: {
    type: Boolean,
    default: false,
  },
})

const getCharCountFn = ref(null)
// 自定义图片上传处理函数
function handleImageUpload(blobInfo, progress) {
  return new Promise((resolve, reject) => {
    console.log(1111, blobInfo.blob(), blobInfo.filename(), progress)
    const url = window.URL.createObjectURL(blobInfo.blob())
    resolve(url)
  })
}
// TinyMCE 编辑器配置
const editorInit = {
  toolbar_mode: 'sliding',
  plugins: [
    // Core editing features (仅使用实际存在的插件)
    'anchor', // 锚点插件：插入和编辑页面锚点（用于页面内跳转）
    'autolink', // 自动链接插件：自动将输入的 URL 和邮箱地址转换为链接
    'link', // 链接插件：插入和编辑超链接
    'lists', // 列表插件：创建有序列表和无序列表
    'searchreplace', // 查找替换插件：在编辑器中查找和替换文本
    'table', // 表格插件：插入和编辑表格，支持合并单元格、调整行列等
    'visualblocks', // 可视化块插件：显示块级元素的边框（如 div、p 等），便于编辑
    'code', // 代码视图插件：查看和编辑 HTML 源代码
    'image', // 图片插件：插入、编辑图片，支持图片上传和调整大小
    'wordcount', // 字数统计插件：统计字符数和字数
  ],
  menubar: false,
  statusbar: props.isShowStatusbar, // 启用状态栏以显示字数统计
  // 数组写法, 会让头部分成两行展示
  toolbar: ['blocks fontsizeinput  bold italic underline forecolor backcolor blockquote link image table | undo redo | code', 'alignleft aligncenter alignright  numlist bullist indent outdent  removeformat formatPainter'],
  font_size_input_default_unit: 'px', // 设置默认单位为 px
  block_formats: 'Paragraph=p; Heading 1=h1; Heading 2=h2; Heading 3=h3; Heading 4=h4; Heading 5=h5; Heading 6=h6', // 移除预格式化文本（pre）
  height: props.height,
  // 图片相关配置
  images_upload_handler: handleImageUpload, // 图片上传处理函数

  license_key: 'gpl', // 使用 GPL 许可证

  // 自定义内容样式，用于高亮搜索结果
  content_style: `
      body { font-size: 14px; }
      p { font-size: 14px; }
      .mce-match-marker {
        background-color: #ffff00 !important;
        color: #000000 !important;
        padding: 2px 0;
        border-radius: 2px;
      }
      .mce-match-marker-selected {
        background-color: #ff6b6b !important;
        color: #ffffff !important;
        padding: 2px 0;
        border-radius: 2px;
      }
    `,

  // 限制最大字符数（使用官方 WordCount 插件）
  setup: (editor) => {
    // 监听编辑器内容变化，触发 FormItem 的 onChange 事件
    getCharCountFn.value = () => {
      return editor.plugins.wordcount.body.getCharacterCount()
    }
    // 编辑器初始化后，设置初始内容
    editor.on('init', () => {
      // 延迟执行，确保状态栏已渲染
      if (!props.isShowStatusbar) {
        return
      }
      const toxStatusbarBranding = editor.getContainer().querySelector('.tox-statusbar__branding')
      if (toxStatusbarBranding) {
        toxStatusbarBranding.style.display = 'none'
      }
      const wordcountBtn = editor.getContainer().querySelector('.tox-statusbar__wordcount')
      if (wordcountBtn) {
        // 点击按钮切换到字符数显示
        wordcountBtn.click()
        // 设置字符数颜色
        wordcountBtn.style.color = '#0a65db'
      }
    })
  },
}
defineExpose({
  getCharCount: getCharCountFn,
})
</script>

<template>
  <Editor
    :init="editorInit"
    v-bind="$attrs"
  />
</template>
