<template>
  <div class="page-content">
    <header class="hero-card">
      <div>
        <p class="eyebrow">Discover trending and top-rated movies</p>
        <h1>Browse the latest movie discoveries</h1>
        <p class="hero-copy">Explore trending titles, search by name, and read details for each movie.</p>
      </div>
      <SearchBar @search="onSearch" />
    </header>

    <div v-if="moviesStore.error" class="alert">{{ moviesStore.error }}</div>

    <MovieList
      title="Trending Movies"
      :movies="moviesStore.trendingMovies"
      :loading="moviesStore.loadingTrending"
      emptyMessage="No trending movies found."
    />

    <MovieList
      title="Top Rated Movies"
      subtitle="Highest rated films from TMDB"
      :movies="moviesStore.topRatedMovies"
      :loading="moviesStore.loadingTopRated"
      emptyMessage="No top rated movies found."
    />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useMoviesStore } from '../store/moviesStore'
import MovieList from '../components/MovieList.vue'
import SearchBar from '../components/SearchBar.vue'

const router = useRouter()
const moviesStore = useMoviesStore()

const onSearch = (query) => {
  if (!query) return
  router.push({ name: 'Search', query: { q: query } })
}

onMounted(() => {
  moviesStore.fetchTrendingMovies()
  moviesStore.fetchTopRatedMovies()
})
</script>

<style scoped>
.page-content {
  display: grid;
  gap: 2rem;
}
.hero-card {
  padding: 2rem;
  border-radius: 24px;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.12);
  display: grid;
  gap: 1.25rem;
}
.eyebrow {
  margin: 0;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: #7dd3fc;
}
h1 {
  margin: 0;
  font-size: clamp(2rem, 3vw, 3rem);
}
.hero-copy {
  margin: 0;
  max-width: 680px;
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
