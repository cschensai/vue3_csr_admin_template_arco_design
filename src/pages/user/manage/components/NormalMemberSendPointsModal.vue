<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { sendPoints } from '~/api/crm'

const emit = defineEmits<{
  (e: 'success'): void
}>()

const { t } = useI18n()

const richModalRef = ref()
const form = ref({
  sendReason: '',
  pointsNumber: null,
})
const rules = ref({
  sendReason: [{ required: true, message: t('common.pleaseInput') }],
  pointsNumber: [{ required: true, message: t('common.pleaseInput') }],
})
const formRef = ref()
const selectedKeys = ref<string[]>([])

function showModal(keys: any) {
  selectedKeys.value = [...keys]
  richModalRef.value?.showModal()
}
async function handleBeforeOk() {
  const errors = await formRef.value?.validate()
  if (errors) {
    return false
  }
  const { data } = await sendPoints({
    memberIds: selectedKeys.value,
    reason: form.value.sendReason,
    giveNum: form.value.pointsNumber,
  })
  if (data.value) {
    emit('success')
    return true
  }
  else {
    return false
  }
}
function handleClose() {
  selectedKeys.value = []
  formRef.value?.clearValidate()
  formRef.value?.resetFields()
}
defineExpose({ showModal })
</script>

<template>
  <RichModal
    ref="richModalRef"
    :width="600"
    :title="$t('normalMemberSendPointsModal.batchSendPoints')"
    :on-before-ok="handleBeforeOk"
    @close="handleClose"
  >
    <AForm ref="formRef" :model="form" size="large" :rules="rules">
      <AFormItem field="sendReason" :label="`${$t('normalMemberSendPointsModal.sendReason')}：`" label-col-flex="280px">
        <AInput
          v-model="form.sendReason"
          :placeholder="$t('normalMemberSendPointsModal.noticeLanguage')"
          :max-length="200"
          show-word-limit
        />
      </AFormItem>
      <AFormItem field="pointsNumber" :label="`${$t('normalMemberSendPointsModal.pointsNumber')}：`" label-col-flex="280px">
        <AInputNumber
          v-model="form.pointsNumber"
          :placeholder="$t('normalMemberSendPointsModal.pleaseInputPositiveInt')"
          :min="1"
          :max="10000"
          :precision="0"
        />
      </AFormItem>
    </AForm>
  </RichModal>
</template>
