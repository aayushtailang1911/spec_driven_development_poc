<template>
  <div class="page-content">
    <div class="search-header">
      <SearchBar v-model="query" @search="submitSearch" />
      <p class="search-summary" v-if="searchStore.query">
        Showing {{ searchStore.totalResults }} results for “{{ searchStore.query }}”
      </p>
    </div>

    <div v-if="searchStore.error" class="alert">{{ searchStore.error }}</div>

    <MovieList
      title="Search Results"
      :movies="searchStore.results"
      :loading="searchStore.loading"
      emptyMessage="No matching movies found. Try another title."
    />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSearchStore } from '../store/searchStore'
import MovieList from '../components/MovieList.vue'
import SearchBar from '../components/SearchBar.vue'

const route = useRoute()
const router = useRouter()
const searchStore = useSearchStore()
const query = ref(route.query.q || '')

const submitSearch = async (value) => {
  if (!value) return
  await router.push({ name: 'Search', query: { q: value } })
  await searchStore.searchMoviesByTitle(value)
}

watch(
  () => route.query.q,
  async (next) => {
    if (next) {
      query.value = next
      await searchStore.searchMoviesByTitle(next)
    } else {
      searchStore.clearSearch()
    }
  },
  { immediate: true }
)

onMounted(() => {
  if (route.query.q) {
    searchStore.searchMoviesByTitle(route.query.q)
  }
})
</script>

<style scoped>
.page-content {
  display: grid;
  gap: 1.5rem;
}
.search-header {
  display: grid;
  gap: 0.75rem;
}
.search-summary {
  margin: 0;
  color: #cbd5e1;
}
.alert {
  padding: 1rem;
  border-radius: 16px;
  background: rgba(220, 38, 38, 0.12);
  color: #fecaca;
  border: 1px solid rgba(248, 113, 113, 0.25);
}
</style>
