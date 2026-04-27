<template>
  <section class="section-block">
    <div class="section-header">
      <h2>{{ title }}</h2>
      <p v-if="subtitle">{{ subtitle }}</p>
    </div>

    <div class="movie-grid">
      <LoaderSkeleton v-if="loading" :count="6" />
      <template v-else>
        <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" />
        <div v-if="!movies.length" class="empty-state">{{ emptyMessage }}</div>
      </template>
    </div>
  </section>
</template>

<script setup>
import MovieCard from './MovieCard.vue'
import LoaderSkeleton from './LoaderSkeleton.vue'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  movies: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  emptyMessage: { type: String, default: 'No movies available.' },
})
</script>

<style scoped>
.section-block {
  margin-bottom: 2rem;
}
.section-header h2 {
  margin: 0 0 0.35rem;
  font-size: 1.35rem;
}
.section-header p {
  margin: 0;
  color: #94a3b8;
}
.movie-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}
.empty-state {
  grid-column: 1 / -1;
  padding: 2rem;
  text-align: center;
  color: #cbd5e1;
}
</style>
