<template>
  <div class="carousel-container">
    <div class="carousel-wrapper">
      <!-- Carousel Slides -->
      <div class="carousel-track" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
        <div v-for="movie in movies" :key="movie.id" class="carousel-slide">
          <router-link :to="`/movie/${movie.id}`" class="slide-link">
            <div class="slide-content">
              <img :src="getBackdropUrl(movie)" :alt="movie.title" class="backdrop" />
              <div class="slide-overlay"></div>
              <div class="slide-info">
                <h2>{{ movie.title }}</h2>
                <p class="overview">{{ truncateText(movie.overview, 150) }}</p>
                <div class="slide-meta">
                  <span class="rating">⭐ {{ movie.vote_average?.toFixed(1) }}</span>
                  <span class="year">{{ movie.release_date?.slice(0, 4) }}</span>
                </div>
              </div>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Navigation Buttons -->
      <button
        class="carousel-btn prev"
        @click="prevSlide"
        aria-label="Previous slide"
        title="Previous"
      >
        ❮
      </button>
      <button
        class="carousel-btn next"
        @click="nextSlide"
        aria-label="Next slide"
        title="Next"
      >
        ❯
      </button>

      <!-- Indicators -->
      <div class="carousel-indicators">
        <button
          v-for="(_, index) in movies"
          :key="index"
          class="indicator"
          :class="{ active: index === currentIndex }"
          @click="currentIndex = index"
          :aria-label="`Go to slide ${index + 1}`"
        ></button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { getMovieImageUrl } from '../services/movieApi'

const props = defineProps({
  movies: {
    type: Array,
    required: true,
  },
  autoplayInterval: {
    type: Number,
    default: 5000,
  },
})

const currentIndex = ref(0)
let autoplayTimeout

const getBackdropUrl = (movie) => {
  if (movie.backdrop_path) {
    return `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
  }
  return getMovieImageUrl(movie.poster_path, movie.title)
}

const truncateText = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % props.movies.length
  resetAutoplay()
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + props.movies.length) % props.movies.length
  resetAutoplay()
}

const resetAutoplay = () => {
  clearTimeout(autoplayTimeout)
  startAutoplay()
}

const startAutoplay = () => {
  if (props.movies.length <= 1) return
  autoplayTimeout = setTimeout(() => {
    currentIndex.value = (currentIndex.value + 1) % props.movies.length
    startAutoplay()
  }, props.autoplayInterval)
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  clearTimeout(autoplayTimeout)
})
</script>

<style scoped>
.carousel-container {
  width: 100%;
  margin-bottom: 2rem;
}

.carousel-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  height: 400px;
  background: #0f172a;
}

.carousel-track {
  display: flex;
  height: 100%;
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.carousel-slide {
  min-width: 100%;
  height: 100%;
  flex-shrink: 0;
}

.slide-link {
  display: block;
  width: 100%;
  height: 100%;
  text-decoration: none;
  color: inherit;
}

.slide-content {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.backdrop {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.slide-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, transparent 100%);
}

.slide-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 2.5rem;
  color: #f8fafc;
  z-index: 2;
}

.slide-info h2 {
  font-size: 2rem;
  font-weight: 700;
  margin: 0 0 1rem 0;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
  line-height: 1.2;
}

.overview {
  font-size: 0.95rem;
  line-height: 1.5;
  margin: 0 0 1.5rem 0;
  max-width: 600px;
  color: #cbd5e1;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
}

.slide-meta {
  display: flex;
  gap: 1.5rem;
  font-weight: 500;
  font-size: 0.95rem;
}

.rating {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #fbbf24;
}

.year {
  color: #94a3b8;
}

/* Navigation Buttons */
.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(15, 23, 42, 0.7);
  color: #f8fafc;
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  z-index: 3;
  backdrop-filter: blur(8px);
}

.carousel-btn:hover {
  background: rgba(125, 211, 252, 0.8);
  transform: translateY(-50%) scale(1.1);
}

.carousel-btn.prev {
  left: 1.5rem;
}

.carousel-btn.next {
  right: 1.5rem;
}

/* Indicators */
.carousel-indicators {
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 3;
}

.indicator {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid rgba(148, 163, 184, 0.4);
  background: transparent;
  cursor: pointer;
  transition: all 0.3s;
}

.indicator.active {
  background: #7dd3fc;
  border-color: #7dd3fc;
  width: 30px;
  border-radius: 999px;
}

.indicator:hover {
  border-color: #7dd3fc;
}

@media (max-width: 768px) {
  .carousel-wrapper {
    height: 300px;
  }

  .slide-info {
    padding: 1.5rem;
  }

  .slide-info h2 {
    font-size: 1.5rem;
    margin-bottom: 0.75rem;
  }

  .overview {
    font-size: 0.85rem;
    margin-bottom: 1rem;
    max-width: 100%;
  }

  .carousel-btn {
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
  }

  .carousel-btn.prev {
    left: 1rem;
  }

  .carousel-btn.next {
    right: 1rem;
  }
}
</style>
