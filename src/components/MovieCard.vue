<template>
  <div class="card-wrapper">
    <router-link :to="`/movie/${movie.id}`" class="card">
      <div class="poster">
        <img loading="lazy" :src="imageUrl" :alt="movie.title" @error="onError" />
        <div v-if="movie.vote_average" class="rating-badge">
          ⭐ {{ movie.vote_average.toFixed(1) }}
        </div>
      </div>
      <div class="card-body">
        <h3>{{ movie.title }}</h3>
        <p class="meta">{{ releaseYear }} • {{ genresList }}</p>
      </div>
    </router-link>
    <WatchlistButton :movie="movie" />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { getMovieImageUrl } from '../services/movieApi'
import WatchlistButton from './WatchlistButton.vue'

const props = defineProps({
  movie: {
    type: Object,
    required: true,
  },
})

const initialUrl = getMovieImageUrl(props.movie.poster_path, props.movie.title)
const imageUrl = ref(initialUrl)
const releaseYear = computed(() => props.movie.release_date?.slice(0, 4) || 'TBA')
const genresList = computed(() => {
  const genres = props.movie.genres || []
  return genres.slice(0, 2).map((g) => g.name).join(', ') || 'Movie'
})

const onError = () => {
  imageUrl.value = getMovieImageUrl(null, props.movie.title)
}
</script>

<style scoped>
.card-wrapper {
  display: grid;
  gap: 0.75rem;
}

.card {
  display: block;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.12);
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  height: 100%;
}

.card:hover {
  transform: translateY(-8px) scale(1.02);
  border-color: rgba(125, 211, 252, 0.45);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
}

.poster {
  position: relative;
  min-height: 260px;
  overflow: hidden;
  background: #0f172a;
}

.poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.card:hover .poster img {
  transform: scale(1.08);
}

.rating-badge {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: rgba(56, 189, 248, 0.95);
  color: #020617;
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
  z-index: 10;
  backdrop-filter: blur(4px);
}

.card-body {
  padding: 1rem;
}

.card-body h3 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
  line-height: 1.4;
}

.meta {
  margin: 0;
  color: #94a3b8;
  font-size: 0.85rem;
}
</style>
