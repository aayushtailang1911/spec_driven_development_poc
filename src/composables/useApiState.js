import { ref, computed } from 'vue'

/**
 * Reusable composable for managing API call state
 * Handles loading, error, and data states
 */
export const useApiState = (initialData = null) => {
  const loading = ref(false)
  const error = ref(null)
  const data = ref(initialData)

  const execute = async (asyncFn) => {
    loading.value = true
    error.value = null
    try {
      const result = await asyncFn()
      data.value = result
      return result
    } catch (err) {
      error.value = err?.message || 'An error occurred'
      throw err
    } finally {
      loading.value = false
    }
  }

  const reset = () => {
    loading.value = false
    error.value = null
    data.value = initialData
  }

  const clear = () => {
    data.value = initialData
  }

  return {
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    data: computed(() => data.value),
    execute,
    reset,
    clear,
  }
}
