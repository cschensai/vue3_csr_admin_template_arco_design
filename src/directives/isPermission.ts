import { useMenuStore } from '~/stores/menu'

function addEl(el) {
  el._parentNode?.replaceChild(el, el._placeholderNode)
}

function removeEl(el) {
  el._parentNode = el.parentNode
  el._placeholderNode = document.createComment('noPermission')
  el.parentNode?.replaceChild(el._placeholderNode, el)
}

export default {
  mounted(el, binding) {
    const menuStore = useMenuStore()
    // cs-log
    if (import.meta.env.VITE_USE_STATIC === 'true' || menuStore.currentUserAuthority === 'SYS_ADMIN' || menuStore.currentUserAuthority === 'TENANT_ADMIN')
      return
    if (Array.isArray(binding.value)) {
      let bol = false
      try {
        binding.value.forEach((e) => {
          if (menuStore.permissionPowerCodes.includes(e)) {
            bol = true
            throw new Error('已匹配')
          }
        })
      }
      catch (err) { }
      if (!bol)
        removeEl(el)
    }
    if (!Array.isArray(binding.value) && !menuStore.permissionPowerCodes.includes(binding.value))
      removeEl(el)
  },
  updated(el, binding) {
    const menuStore = useMenuStore()
    // cs-log
    if (import.meta.env.VITE_USE_STATIC === 'true' || menuStore.currentUserAuthority === 'SYS_ADMIN' || menuStore.currentUserAuthority === 'TENANT_ADMIN')
      return
    if (Array.isArray(binding.value)) {
      let bol = false
      try {
        binding.value.forEach((e) => {
          if (menuStore.permissionPowerCodes.includes(e)) {
            bol = true
            throw new Error('已匹配')
          }
        })
      }
      catch (err) { }
      if (bol)
        addEl(el)
      else
        removeEl(el)
    }
    else {
      if (menuStore.permissionPowerCodes.includes(binding.value))
        addEl(el)
      else
        removeEl(el)
    }
  },
}
