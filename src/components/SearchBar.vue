<template>
  <form class="search-form" @submit.prevent="submitSearch">
    <input
      type="text"
      v-model="query"
      :placeholder="placeholder"
      aria-label="Search movies"
    />
    <button type="submit">Search</button>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Search movies by title...' },
})

const emit = defineEmits(['update:modelValue', 'search'])

const query = ref(props.modelValue)

watch(query, (value) => {
  emit('update:modelValue', value)
})

const submitSearch = () => {
  emit('search', query.value.trim())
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
}
.search-form button {
  border: none;
  border-radius: 999px;
  padding: 0.85rem 1.4rem;
  background: #38bdf8;
  color: #020617;
  font-weight: 700;
}
</style>
