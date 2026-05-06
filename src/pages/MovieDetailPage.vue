<template>
  <div class="detail-page">
    <div v-if="pageError" class="alert">{{ pageError }}</div>

    <div v-if="isLoading" class="detail-loader">
      <LoaderSkeleton :count="1" />
    </div>

    <section v-else-if="moviesStore.selectedMovie" class="detail-card">
      <div class="detail-top">
        <div class="poster-frame">
          <img loading="lazy" :src="imageUrl" :alt="moviesStore.selectedMovie.title" @error="onError" />
        </div>
        <div class="detail-summary">
          <p class="eyebrow">Movie Detail</p>
          <h1>{{ moviesStore.selectedMovie.title }}</h1>
          <p class="meta">
            {{ year }} • {{ runtime }} min • {{ genres }}
          </p>
          <p class="overview">{{ moviesStore.selectedMovie.overview }}</p>
           <div class="cast-block" v-if="moviesStore.movieCredits.length">
        <h3>Top Cast</h3>
        <div class="cast-grid">
          <div v-for="actor in moviesStore.movieCredits" :key="actor.cast_id" class="cast-card">
            <p class="cast-name">{{ actor.name }}</p>
            <p class="cast-role">as {{ actor.character }}</p>
          </div>
        </div>
      </div>
          <div class="actions">
            <div class="rating-pill">⭐ {{ moviesStore.selectedMovie.vote_average.toFixed(1) }} • {{ moviesStore.selectedMovie.vote_count }} votes</div>
            <button
              v-if="primaryTrailer"
              class="trailer-btn"
              @click="showTrailerModal"
              title="Watch trailer"
              aria-label="Watch trailer"
            >
              ▶ Watch Trailer
            </button>
            <button
              class="watchlist-btn"
              :class="{ active: isInWatchlist }"
              @click="toggleWatchlist"
              :title="isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'"
              aria-label="Toggle watchlist"
            >
              <span v-if="isInWatchlist">♥</span>
              <span v-else>♡</span>
              <span class="label">{{ isInWatchlist ? 'Saved' : 'Save' }}</span>
            </button>
            <button class="back-button" @click="goBack">← Back</button>
          </div>
        </div>
      </div>

     
    </section>

    <!-- Trailer Modal -->
    <TrailerModal 
      :isOpen="showTrailer"
      :videoKey="primaryTrailer?.key"
      :videoName="primaryTrailer?.name"
      @close="showTrailer = false"
    />
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMoviesStore } from '../store/moviesStore'
import { useWatchlistStore } from '../store/watchlistStore'
import LoaderSkeleton from '../components/LoaderSkeleton.vue'
import TrailerModal from '../components/TrailerModal.vue'
import { getMovieImageUrl } from '../services/movieApi'

const route = useRoute()
const router = useRouter()
const moviesStore = useMoviesStore()
const watchlistStore = useWatchlistStore()
const movieId = computed(() => route.params.id)
const imageUrl = ref('')
const showTrailer = ref(false)
const fallbackImage = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22500%22 height=%22750%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%230f172a%22/%3E%3Ctext x=%2250%25%22 y=%2242%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%23cbd5e1%22 font-family=%22Inter,%20sans-serif%22 font-size=%2230%22%3ENo%20Image%3C/text%3E%3C/svg%3E'

const isLoading = computed(() => moviesStore.loadingDetail || moviesStore.loadingCredits)
const year = computed(() => moviesStore.selectedMovie?.release_date?.slice(0, 4) || 'TBA')
const runtime = computed(() => moviesStore.selectedMovie?.runtime || '—')
const genres = computed(() => moviesStore.selectedMovie?.genres?.map((genre) => genre.name).join(', ') || 'Unknown')
const pageError = computed(() => moviesStore.errorDetail || moviesStore.errorCredits)
const isInWatchlist = computed(() => moviesStore.selectedMovie && watchlistStore.isInWatchlist(moviesStore.selectedMovie.id))
const primaryTrailer = computed(() => moviesStore.movieVideos[0] || null)

const onError = () => {
  imageUrl.value = fallbackImage
}

const toggleWatchlist = () => {
  if (moviesStore.selectedMovie) {
    watchlistStore.toggleWatchlist(moviesStore.selectedMovie)
  }
}

const showTrailerModal = () => {
  if (primaryTrailer.value) {
    showTrailer.value = true
  }
}

const goBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push({ name: 'Home' })
  }
}

watch(
  () => moviesStore.selectedMovie,
  (movie) => {
    imageUrl.value = getMovieImageUrl(movie?.poster_path, movie?.title)
  },
  { immediate: true }
)

watch(
  movieId,
  async (id) => {
    moviesStore.clearSelectedMovie()
    if (id) {
      await Promise.all([
        moviesStore.fetchMovieDetail(id),
        moviesStore.fetchMovieCredits(id),
        moviesStore.fetchMovieVideos(id),
      ])
    }
  },
  { immediate: true }
)

</script>

<style scoped>
.detail-page {
  display: grid;
  gap: 1.5rem;
}
.back-button {
  align-self: start;
  width: fit-content;
  border: none;
  background: rgba(56, 189, 248, 0.12);
  color: #bae6fd;
  padding: 0.75rem 1rem;
  border-radius: 999px;
}
.detail-card {
  padding: 1.5rem;
  border-radius: 24px;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.12);
}
.detail-top {
  display: grid;
  gap: 1.5rem;
}
.poster-frame {
  border-radius: 24px;
  overflow: hidden;
  max-width: 340px;
  min-height: 500px;
}
.poster-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.detail-summary {
  display: grid;
  gap: 1rem;
}
.eyebrow {
  margin: 0;
  color: #7dd3fc;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 0.8rem;
}
h1 {
  margin: 0;
  font-size: clamp(2rem, 3vw, 2.75rem);
}
.meta {
  margin: 0;
  color: #94a3b8;
}
.overview {
  margin: 0;
  color: #cbd5e1;
  line-height: 1.8;
}

.actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.rating-pill {
  display: inline-flex;
  padding: 0.65rem 1rem;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.14);
  color: #bae6fd;
  font-weight: 600;
}

.trailer-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.2rem;
  background: rgba(229, 62, 62, 0.12);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.95rem;
}

.trailer-btn:hover {
  background: rgba(239, 68, 68, 0.2);
  border-color: rgba(239, 68, 68, 0.6);
  transform: translateY(-2px);
}

.watchlist-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.2rem;
  background: rgba(236, 72, 153, 0.12);
  color: #fbcfe8;
  border: 1px solid rgba(236, 72, 153, 0.3);
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.95rem;
}

.watchlist-btn:hover {
  background: rgba(236, 72, 153, 0.2);
  border-color: rgba(236, 72, 153, 0.6);
  transform: translateY(-2px);
}

.watchlist-btn.active {
  background: rgba(236, 72, 153, 0.95);
  color: #fff;
  border-color: rgba(236, 72, 153, 1);
}

.watchlist-btn.active:hover {
  background: rgba(236, 72, 153, 0.85);
}

.watchlist-btn span:first-child {
  font-size: 1.1rem;
}

.label {
  display: inline;
}

.cast-block h2 {
  margin: 0 0 1rem;
}
.cast-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 1rem;
}
.cast-card {
  padding: 1rem;
  border-radius: 18px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.08);
}
.cast-name {
  margin: 0 0 0.35rem;
  font-weight: 700;
}
.cast-role {
  margin: 0;
  color: #94a3b8;
}
.alert {
  padding: 1rem;
  border-radius: 16px;
  background: rgba(220, 38, 38, 0.12);
  color: #fecaca;
  border: 1px solid rgba(248, 113, 113, 0.25);
}
@media (min-width: 900px) {
  .detail-top {
    grid-template-columns: 340px 1fr;
    align-items: start;
  }
}


</style>
