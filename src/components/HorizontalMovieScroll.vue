<template>
  <section class="movie-scroll-section">
    <div class="section-header">
      <h2 class="section-title">{{ title }}</h2>
      <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
    </div>

    <div v-if="loading" class="loading-skeleton">
      <div v-for="i in 6" :key="i" class="skeleton-card"></div>
    </div>

    <div v-else-if="movies.length > 0" class="scroll-container" ref="containerRef">
      <div class="carousel-track" :style="{ transform: `translateX(${-scrollOffset}px)` }">
        <router-link
          v-for="movie in movies"
          :key="movie.id"
          :to="{ name: 'MovieDetail', params: { id: movie.id } }"
          class="movie-card"
        >
          <div class="card-image">
            <img
              :src="getImageUrl(movie.poster_path, movie.title)"
              :alt="movie.title"
              loading="lazy"
              @error="onImageError"
            />
            <div class="card-overlay">
              <div class="rating">⭐ {{ movie.vote_average.toFixed(1) }}</div>
            </div>
          </div>
          <div class="card-info">
            <h3 class="card-title">{{ movie.title }}</h3>
            <p class="card-year">{{ movie.release_date?.slice(0, 4) || 'TBA' }}</p>
          </div>
        </router-link>
      </div>

      <button
        v-if="scrollOffset < maxScroll"
        class="nav-btn nav-next"
        @click="scrollNext"
        aria-label="Scroll right"
      >
        ›
      </button>
      <button
        v-if="scrollOffset > 0"
        class="nav-btn nav-prev"
        @click="scrollPrev"
        aria-label="Scroll left"
      >
        ‹
      </button>
    </div>

    <div v-else class="empty-state">
      <p>{{ emptyMessage }}</p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getMovieImageUrl } from '../services/movieApi'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  movies: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  emptyMessage: {
    type: String,
    default: 'No movies available.',
  },
})

const scrollOffset = ref(0)
const containerRef = ref(null)

const getImageUrl = (path, title) => {
  return getMovieImageUrl(path, title)
}

// Compute card width dynamically based on viewport
const cardWidth = computed(() => {
  // Default for desktop (>1024px)
  let width = 200
  let gap = 16 // 1rem in px

  // Tablet/medium screens (≤1024px)
  if (typeof window !== 'undefined' && window.innerWidth <= 1024) {
    width = 160
    gap = 12 // 0.75rem in px
  }

  // Mobile (≤640px)
  if (typeof window !== 'undefined' && window.innerWidth <= 640) {
    width = 120
    gap = 8 // 0.5rem in px
  }

  return width + gap
})

const visibleCards = computed(() => {
  // Show 6 cards on desktop, 4 on tablet, 3 on mobile
  if (typeof window !== 'undefined' && window.innerWidth <= 640) return 3
  if (typeof window !== 'undefined' && window.innerWidth <= 1024) return 4
  return 6
})

const maxScroll = computed(() => {
  const totalWidth = props.movies.length * cardWidth.value
  const containerWidth = visibleCards.value * cardWidth.value
  return Math.max(0, totalWidth - containerWidth)
})

const scrollNext = () => {
  const scrollAmount = cardWidth.value * 2 // Scroll by 2 cards
  scrollOffset.value = Math.min(scrollOffset.value + scrollAmount, maxScroll.value)
}

const scrollPrev = () => {
  const scrollAmount = cardWidth.value * 2 // Scroll by 2 cards
  scrollOffset.value = Math.max(scrollOffset.value - scrollAmount, 0)
}

const onImageError = (event) => {
  event.target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22300%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%230f172a%22/%3E%3C/svg%3E'
}
</script>

<style scoped>
.movie-scroll-section {
  display: grid;
  gap: 1.5rem;
}

.section-header {
  display: grid;
  gap: 0.5rem;
}

.section-title {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
}

.section-subtitle {
  margin: 0;
  color: #94a3b8;
  font-size: 0.95rem;
}

.scroll-container {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
}

.carousel-track {
  display: flex;
  gap: 1rem;
  transition: transform 0.5s ease-out;
  will-change: transform;
}

.movie-card {
  flex: 0 0 200px;
  height: fit-content;
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s;
}

.movie-card:hover {
  transform: scale(1.05);
}

.card-image {
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 3;
  border-radius: 12px;
  overflow: hidden;
  background: #1e293b;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  padding: 0.75rem;
  opacity: 0;
  transition: opacity 0.2s;
}

.movie-card:hover .card-overlay {
  opacity: 1;
}

.rating {
  background: rgba(56, 189, 248, 0.2);
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #bae6fd;
}

.card-info {
  padding: 0.75rem 0;
  display: grid;
  gap: 0.25rem;
}

.card-title {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.3;
  color: #f8fafc;
}

.card-year {
  margin: 0;
  font-size: 0.85rem;
  color: #64748b;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  color: #f8fafc;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;
}

.nav-btn:hover {
  background: rgba(0, 0, 0, 0.9);
  transform: translateY(-50%) scale(1.1);
}

.nav-prev {
  left: 1rem;
}

.nav-next {
  right: 1rem;
}

.loading-skeleton {
  display: flex;
  gap: 1rem;
  overflow: hidden;
}

.skeleton-card {
  flex: 0 0 200px;
  aspect-ratio: 2 / 3;
  border-radius: 12px;
  background: linear-gradient(
    90deg,
    #1e293b 0%,
    #334155 50%,
    #1e293b 100%
  );
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.empty-state {
  padding: 2rem;
  text-align: center;
  color: #64748b;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.5);
}

@media (max-width: 1024px) {
  .carousel-track {
    gap: 0.75rem;
  }

  .movie-card {
    flex: 0 0 160px;
  }
}

@media (max-width: 640px) {
  .carousel-track {
    gap: 0.5rem;
  }

  .movie-card {
    flex: 0 0 120px;
  }

  .nav-btn {
    width: 36px;
    height: 36px;
    font-size: 1.2rem;
  }
}
</style>
