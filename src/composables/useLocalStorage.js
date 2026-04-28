import { ref, computed } from 'vue'

/**
 * Composable for managing localStorage with reactive state
 */
export const useLocalStorage = (key, defaultValue) => {
  const getStoredValue = () => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return defaultValue
    }
  }

  const data = ref(getStoredValue())

  const setData = (value) => {
    try {
      data.value = value
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }

  const clear = () => {
    try {
      data.value = defaultValue
      localStorage.removeItem(key)
    } catch (error) {
      console.error(`Error clearing localStorage key "${key}":`, error)
    }
  }

  return {
    data: computed(() => data.value),
    setData,
    clear,
  }
}
