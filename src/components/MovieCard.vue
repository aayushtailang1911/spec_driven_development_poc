<template>
  <router-link :to="`/movie/${movie.id}`" class="card">
    <div class="poster">
      <img :src="imageUrl" :alt="movie.title" @error="onError" />
    </div>
    <div class="card-body">
      <h3>{{ movie.title }}</h3>
      <p class="meta">{{ releaseYear }} • ⭐ {{ movie.vote_average.toFixed(1) }}</p>
    </div>
  </router-link>
</template>

<script setup>
import { computed, ref } from 'vue'
import { getMovieImageUrl } from '../services/movieApi'

const props = defineProps({
  movie: {
    type: Object,
    required: true,
  },
})

const initialUrl = getMovieImageUrl(props.movie.poster_path, props.movie.title)
const imageUrl = ref(initialUrl)
const releaseYear = computed(() => props.movie.release_date?.slice(0, 4) || 'TBA')

const onError = () => {
  imageUrl.value = getMovieImageUrl(null, props.movie.title)
}
</script>

<style scoped>
.card {
  display: block;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.12);
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s ease, border-color 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  border-color: rgba(125, 211, 252, 0.45);
}
.poster {
  min-height: 260px;
  overflow: hidden;
  background: #0f172a;
}
.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.card-body {
  padding: 1rem;
}
.card-body h3 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
}
.meta {
  margin: 0;
  color: #94a3b8;
  font-size: 0.9rem;
}
</style>
