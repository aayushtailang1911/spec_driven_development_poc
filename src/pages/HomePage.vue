<template>
  <div class="page-content">
    <!-- Featured Carousel -->
    <MovieCarousel
      v-if="!searchStore.query && moviesStore.trendingMovies.length > 0"
      :movies="moviesStore.trendingMovies.slice(0, 8)"
      :autoplayInterval="3000"
    />

    <!-- Search Summary -->
    <p v-if="searchStore.query" class="search-summary">
      Found {{ searchStore.totalResults }} results for "{{ searchStore.query }}"
    </p>

    <!-- Errors -->
    <div v-if="moviesStore.errorTrending || moviesStore.errorTopRated" class="alert alert-error">
      <p v-if="moviesStore.errorTrending">{{ moviesStore.errorTrending }}</p>
      <p v-if="moviesStore.errorTopRated">{{ moviesStore.errorTopRated }}</p>
    </div>

    <div v-if="searchStore.error" class="alert alert-error">{{ searchStore.error }}</div>

    <!-- Search Results (when searching) -->
    <MovieList
      v-if="searchStore.query"
      title="Search Results"
      :movies="searchStore.results"
      :loading="searchStore.loading"
      emptyMessage="No matching movies found. Try another title."
    />

    <!-- Default Browse Sections (when not searching) -->
    <template v-else>
      <!-- Region Filter -->
      <RegionFilter
        :selectedRegion="moviesStore.currentRegion"
        @update-region="handleRegionChange"
      />

      <!-- Trending Section -->
      <HorizontalMovieScroll
        title="Trending Movies"
        subtitle="What's popular right now"
        :movies="moviesStore.trendingMovies"
        :loading="moviesStore.loadingTrending"
        emptyMessage="No trending movies available."
      />

      <!-- Top Rated Section -->
      <HorizontalMovieScroll
        title="Top Rated Movies"
        subtitle="Highest rated titles in our collection"
        :movies="moviesStore.topRatedMovies"
        :loading="moviesStore.loadingTopRated"
        emptyMessage="No top rated movies available."
      />

      <!-- Genre Sections -->
      <template v-for="genre in displayedGenres" :key="genre.id">
        <HorizontalMovieScroll
          :title="`${genre.name} Movies`"
          :movies="moviesStore.genreMovies[genre.id]?.movies || []"
          :loading="moviesStore.genreLoadingStates[genre.id] || false"
          :emptyMessage="`No ${genre.name.toLowerCase()} movies available.`"
        />
      </template>
    </template>
  </div>
</template>


<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMoviesStore } from '../store/moviesStore'
import { useSearchStore } from '../store/searchStore'
import MovieList from '../components/MovieList.vue'
import MovieCarousel from '../components/MovieCarousel.vue'
import RegionFilter from '../components/RegionFilter.vue'
import HorizontalMovieScroll from '../components/HorizontalMovieScroll.vue'

const route = useRoute()
const moviesStore = useMoviesStore()
const searchStore = useSearchStore()
const searchQuery = ref(route.query.q || '')

// Display top 8 genres as sections
const displayedGenres = computed(() => moviesStore.genres.slice(0, 8))

const handleRegionChange = (region) => {
  moviesStore.setCurrentRegion(region)
  // Refetch genre movies for new region
  displayedGenres.value.forEach(genre => {
    moviesStore.fetchMoviesForGenre(genre.id, genre.name)
  })
}

watch(
  () => route.query.q,
  async (next) => {
    searchQuery.value = next || ''
    if (next) {
      await searchStore.searchMoviesByTitle(next)
    } else {
      searchStore.clearSearch()
    }
  }
)

onMounted(async () => {
  moviesStore.fetchTrendingMovies()
  moviesStore.fetchTopRatedMovies()
  
  // Load genres
  if (moviesStore.genres.length === 0) {
    await moviesStore.fetchGenres()
  }
  
  // Fetch movies for each genre
  displayedGenres.value.forEach(genre => {
    moviesStore.fetchMoviesForGenre(genre.id, genre.name)
  })
  
  // If coming from URL with search query
  if (route.query.q) {
    searchStore.searchMoviesByTitle(route.query.q)
  }
})
</script>

<style scoped>
.page-content {
  display: grid;
  gap: 2rem;
}

.search-summary {
  margin: 0;
  color: #cbd5e1;
  font-size: 0.95rem;
  padding: 0.5rem 0;
}

.alert {
  padding: 1rem;
  border-radius: 16px;
  border: 1px solid;
}

.alert-error {
  background: rgba(220, 38, 38, 0.12);
  color: #fecaca;
  border-color: rgba(248, 113, 113, 0.25);
}
</style>
