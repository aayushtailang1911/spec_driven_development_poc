<template>
  <form class="search-form" @submit.prevent="submitSearch">
    <input
      type="text"
      v-model="query"
      :placeholder="placeholder"
      @input="onInput"
      aria-label="Search movies"
    />
    <button type="submit" class="search-btn">🔍</button>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Search movies by title...' },
  minChars: { type: Number, default: 3 },
})

const emit = defineEmits(['update:modelValue', 'search', 'input'])

const query = ref(props.modelValue)

watch(query, (value) => {
  emit('update:modelValue', value)
})

const onInput = () => {
  const trimmedQuery = query.value.trim()
  // Emit input event for live search (with minimum character check)
  emit('input', trimmedQuery)
  
  // Auto-search if user has typed at least minChars characters
  if (trimmedQuery.length >= props.minChars) {
    emit('search', trimmedQuery)
  }
}

const submitSearch = () => {
  const trimmedQuery = query.value.trim()
  if (trimmedQuery.length > 0) {
    emit('search', trimmedQuery)
  }
}
</script>

<style scoped>
.search-form {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}
.search-form input {
  flex: 1;
  min-width: 220px;
  padding: 0.85rem 1rem;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.26);
  background: rgba(15, 23, 42, 0.9);
  color: #f8fafc;
  font-size: 0.95rem;
  outline: none;
  transition: all 0.3s;
}
.search-form input:focus {
  border-color: rgba(125, 211, 252, 0.6);
  background: rgba(15, 23, 42, 0.95);
}
.search-form input::placeholder {
  color: #64748b;
}
.search-btn {
  border: none;
  background: #38bdf8;
  color: #020617;
  font-weight: 700;
  padding: 0.85rem 1.4rem;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.95rem;
}
.search-btn:hover {
  background: #0ea5e9;
  transform: translateY(-2px);
}
</style>
