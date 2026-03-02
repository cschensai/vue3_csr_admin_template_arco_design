import type { Ref } from 'vue'
import { debounce } from 'lodash-es'
import { t } from '~/locale'
/**
 * 使用 RichEditor 验证的 composable
 * @param editorRef RichEditor 组件的 ref 引用
 * @param maxChars 最大字符数
 * @returns 返回验证规则和触发验证的函数
 */
export function useRichEditorValidation(
  payload: {
    formRef: Ref<any>
    fieldName: string
    maxChars: number
  },
) {
  const { formRef, fieldName, maxChars } = payload
  /**
   * 创建字符数验证规则
   */
  const editorRef = ref<{ getCharCount?: () => number } | null>(null)

  // 通用字符数验证规则
  const checkCharCountRule = {
    validator: (value: any, callback: (error?: string) => void) => {
      const charCount = editorRef.value?.getCharCount?.() || 0
      if (charCount > maxChars) {
        const errorMessage: string = t('richEditorValidation.maxChars', { maxChars })
        callback(errorMessage)
      }
      else {
        callback()
      }
    },
  }
  // 主动触发Form表单验证
  const triggerValidation = debounce(() => {
    formRef.value?.validateField(fieldName)
  }, 100)

  return {
    checkCharCountRule,
    triggerValidation,
    editorRef,
  }
}
