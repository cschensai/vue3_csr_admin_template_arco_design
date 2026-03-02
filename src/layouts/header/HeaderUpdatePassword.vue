<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Message } from '@arco-design/web-vue'
import { authChangePasswordDefaultRest } from '~/api/auth'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
})

const emits = defineEmits(['closeModal'])

/** 判断密码至少8位，必须包含特殊字符、英文、数字 */
function validatePassword(password: string): boolean {
  const regex = /^(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/i
  return regex.test(password)
}

const { t } = useI18n()
const formRef = ref()
const formData = reactive({
  currentPassword: '',
  newPassword: '',
  password2: '',
})
const rules = {
  currentPassword: [
    {
      required: true,
      message: t('headerUpdatePassword.oldPasswordRequired'),

    },
  ],
  newPassword: [
    {
      required: true,
      message: t('headerUpdatePassword.newPasswordRequired'),

    },
    {
      validator: (value: string, cb: (str?: string) => void) => {
        const flag = validatePassword(value)
        if (!flag)
          cb(t('headerUpdatePassword.newPasswordFormat'))
        else
          cb()
      },
    },
  ],
  password2: [
    {
      required: true,
      message: t('headerUpdatePassword.confirmPasswordRequired'),
    },
    {
      validator: (value: string, cb: (str?: string) => void) => {
        if (value !== formData.newPassword)
          cb(t('headerUpdatePassword.confirmPasswordNotMatch'))
        else
          cb()
      },
    },
  ],
}
function handleCancel() {
  Object.assign(formData, {
    currentPassword: '',
    newPassword: '',
    password2: '',
  })
  formRef.value.clearValidate()
  emits('closeModal')
}
async function handleOk() {
  const params = {
    currentPassword: formData.currentPassword,
    newPassword: formData.newPassword,
  }
  formRef.value.validate().then(async (err: any) => {
    if (!err) {
      const { data } = await authChangePasswordDefaultRest(params)
      if (!data.value)
        return
      Message.success(t('headerUpdatePassword.passwordSuccess'))
      handleCancel()
    }
  })
}
</script>

<template>
  <a-modal :visible="props.visible" :ok-text="$t('common.save')" @ok="handleOk" @cancel="handleCancel">
    <template #title>
      {{ $t('navbar.action.changePassword') }}
    </template>
    <AForm ref="formRef" :rules="rules" :model="formData" :style="{ width: '460px' }" :auto-label-width="true">
      <AFormItem field="currentPassword" :label="$t('headerUpdatePassword.oldPassword')" validate-trigger="blur">
        <AInputPassword v-model="formData.currentPassword" :placeholder="$t('headerUpdatePassword.oldPasswordPlaceholder')" />
      </AFormItem>
      <AFormItem field="newPassword" :label="$t('headerUpdatePassword.newPassword')" validate-trigger="blur">
        <AInputPassword v-model="formData.newPassword" :placeholder="$t('headerUpdatePassword.newPasswordPlaceholder')" />
      </AFormItem>
      <AFormItem field="password2" :label="$t('headerUpdatePassword.confirmPassword')" validate-trigger="blur">
        <AInputPassword v-model="formData.password2" :placeholder="$t('headerUpdatePassword.confirmPasswordPlaceholder')" />
      </AFormItem>
    </AForm>
  </a-modal>
</template>

<style scoped lang="less"></style>
