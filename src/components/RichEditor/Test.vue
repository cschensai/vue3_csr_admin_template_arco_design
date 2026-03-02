<script setup>
import { Message } from '@arco-design/web-vue'
import RichEditor from '~/components/RichEditor/index.vue'

const formRef = ref()

const formData = reactive({
  content: '',
})

const rules = {
  content: [
    {
      required: true,
      message: '请输入内容',
    },
  ],
}

function handleSubmit() {
  formRef.value?.validate().then((errors) => {
    if (!errors) {
      Message.success('表单验证通过！')
      console.log('表单数据:', formData)
    }
  })
}
function handleReset() {
  formRef.value?.resetFields()
  formRef.value?.clearValidate()
}
</script>

<template>
  <div style="padding: 20px; max-width: 1200px; margin: 0 auto;">
    <AForm
      ref="formRef"
      :model="formData"
      :rules="rules"
    >
      <AFormItem
        field="content"
        label="内容"
      >
        <RichEditor
          v-model="formData.content"
          :height="300"
          @update:model-value="formRef.validate('content')"
        />
      </AFormItem>

      <AFormItem>
        <a-space>
          <a-button type="primary" @click="handleSubmit">
            提交
          </a-button>
          <a-button @click="handleReset">
            重置
          </a-button>
        </a-space>
      </AFormItem>
    </AForm>
    <div>
      {{ formData.content }}
    </div>
  </div>
</template>
