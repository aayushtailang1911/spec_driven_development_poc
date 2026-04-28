<template>
  <div class="page-content">
    <header class="hero-card">
      <div class="hero-text">
        <p class="eyebrow">Discover trending and top-rated movies</p>
        <h1>Browse the Latest Movie Discoveries</h1>
        <p class="hero-copy">Explore trending titles, search by name, and read details for each movie.</p>
        <!-- <router-link to="/search" class="cta-button">Explore Now →</router-link> -->
      </div>
      <div class="hero-search">
        <SearchBar @search="onSearch" />
      </div>
    </header>

    <div v-if="moviesStore.errorTrending || moviesStore.errorTopRated" class="alert">
      <p v-if="moviesStore.errorTrending">{{ moviesStore.errorTrending }}</p>
      <p v-if="moviesStore.errorTopRated">{{ moviesStore.errorTopRated }}</p>
    </div>

    <MovieList
      title="Trending Movies"
      :movies="moviesStore.trendingMovies"
      :loading="moviesStore.loadingTrending"
      emptyMessage="No trending movies found."
    />

    <MovieList
      title="Top Rated Movies"
      subtitle="Highest rated titles in this collection"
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
  padding: 3rem 2rem;
  border-radius: 24px;
  background: linear-gradient(135deg, rgba(30, 58, 138, 0.4) 0%, rgba(15, 23, 42, 0.92) 100%);
  border: 1px solid rgba(125, 211, 252, 0.25);
  display: grid;
  gap: 1.5rem;
}

.hero-text {
  display: grid;
  gap: 1rem;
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
  color: #f8fafc;
  line-height: 1.2;
}

.hero-copy {
  margin: 0;
  max-width: 680px;
  color: #cbd5e1;
  font-size: 1.05rem;
  line-height: 1.6;
}

.cta-button {
  display: inline-block;
  padding: 0.85rem 1.8rem;
  background: linear-gradient(135deg, #38bdf8, #06b6d4);
  color: #020617;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s;
  width: fit-content;
  border: 2px solid transparent;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(56, 189, 248, 0.4);
  background: linear-gradient(135deg, #06b6d4, #38bdf8);
}

.alert {
  padding: 1rem;
  border-radius: 16px;
  background: rgba(220, 38, 38, 0.12);
  color: #fecaca;
  border: 1px solid rgba(248, 113, 113, 0.25);
}

@media (min-width: 768px) {
  .hero-card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 3rem;
  }

  .hero-search {
    order: 2;
  }
}

@media (max-width: 767px) {
  .hero-card {
    padding: 2rem 1.5rem;
  }

  h1 {
    font-size: 2rem;
  }

  .cta-button {
    font-size: 0.95rem;
    padding: 0.75rem 1.5rem;
  }
}
</style>
