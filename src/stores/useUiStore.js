import { defineStore } from 'pinia'
import { ref } from 'vue'

// This store manages UI state such as toasts and confirmation dialogs.
// It allows different components to trigger notifications and confirmation dialogs without duplicating code.
export const useUiStore = defineStore('ui', () => {
  const toasts = ref([]) // stores active toast notifications
  const confirmDialog = ref({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    variant: 'danger'
  })

  let toastId = 0 // unique ID generator for toasts
  let resolveConfirm = null

  // Remove a toast notification by its ID.
  const removeToast = (id) => {
    toasts.value = toasts.value.filter(toast => toast.id !== id)
  }

  // show new toast notification with message, type (success, error, info), and auto-remove after timeout
  const notify = (message, type = 'info', timeout = 3200) => {
    const id = ++toastId
    toasts.value.push({ id, message, type })

    if (timeout > 0) {
      setTimeout(() => removeToast(id), timeout)
    }
  }
  // Helper functions to show different types of toast notifications.
  const success = (message) => notify(message, 'success')
  const error = (message) => notify(message, 'error', 4200)
  const info = (message) => notify(message, 'info')

  //Open confirmation dialog and return a promise
  //The promise resolves to true if the user confirms, or false if they cancel.
  const confirm = ({
    title = 'Please confirm',
    message = 'Are you sure?',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    variant = 'danger'
  } = {}) => new Promise((resolve) => {
    resolveConfirm = resolve
    // Open the confirmation dialog with the provided options.
    confirmDialog.value = {
      isOpen: true,
      title,
      message,
      confirmText,
      cancelText,
      variant
    }
  })

  // Called when user clicks confirm or cancel
  // Sends result back to the promise
  const resolveDialog = (result) => {
    if (resolveConfirm) {
      resolveConfirm(result)
      resolveConfirm = null
    }

    confirmDialog.value.isOpen = false // Close the dialog
  }

  return {
    toasts,
    confirmDialog,
    notify,
    success,
    error,
    info,
    removeToast,
    confirm,
    resolveDialog
  }
})
