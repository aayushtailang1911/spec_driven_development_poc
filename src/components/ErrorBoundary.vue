<template>
  <div v-if="hasError" class="error-boundary">
    <div class="error-container">
      <div class="error-icon">⚠️</div>
      <h2>Something went wrong</h2>
      <p class="error-message">{{ error?.message || 'An unexpected error occurred' }}</p>
      <button class="error-button" @click="reset">Try Again</button>
      <router-link to="/" class="error-link">Back to Home</router-link>
    </div>
  </div>
  <template v-else>
    <slot />
  </template>
</template>

<script setup>
import { ref, onErrorCaptured } from 'vue'
import { useRouter } from 'vue-router'

const error = ref(null)
const hasError = ref(false)
const router = useRouter()

onErrorCaptured((err) => {
  error.value = err
  hasError.value = true
  console.error('Error caught by boundary:', err)
  return false
})

const reset = () => {
  error.value = null
  hasError.value = false
}
</script>

<style scoped>
.error-boundary {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at top, #081b3f 0%, #050a19 45%, #03050d 100%);
  padding: 1rem;
}

.error-container {
  text-align: center;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(220, 38, 38, 0.3);
  border-radius: 24px;
  padding: 3rem 2rem;
  max-width: 500px;
}

.error-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

h2 {
  margin: 0 0 0.5rem;
  color: #f8fafc;
  font-size: 1.5rem;
}

.error-message {
  margin: 0 0 1.5rem;
  color: #cbd5e1;
  line-height: 1.6;
}

.error-button {
  display: inline-block;
  padding: 0.85rem 1.8rem;
  background: linear-gradient(135deg, #38bdf8, #06b6d4);
  color: #020617;
  border: none;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
  margin-right: 0.5rem;
  transition: transform 0.2s, box-shadow 0.2s;
}

.error-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(56, 189, 248, 0.3);
}

.error-link {
  display: inline-block;
  padding: 0.85rem 1.8rem;
  background: rgba(56, 189, 248, 0.12);
  color: #bae6fd;
  border: 1px solid rgba(56, 189, 248, 0.3);
  border-radius: 999px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
}

.error-link:hover {
  background: rgba(56, 189, 248, 0.2);
  border-color: rgba(56, 189, 248, 0.6);
}
</style>
