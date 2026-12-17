import { ref } from 'vue'

// declared outside to share across components
const isOpen = ref(false) // modal visibility state
const item = ref(null) // current item being edited

export function useEditModal() { // export allowing use in multiple components
  const open = (data) => { // open modal with data
    item.value = { ...data } // make copy of data to avoid direct changes
    isOpen.value = true // show modal
  }

  const close = () => {
    isOpen.value = false // hide modal
    item.value = null // clear current item
  }

  return {
    isOpen,
    item,
    open,
    close
  }
}