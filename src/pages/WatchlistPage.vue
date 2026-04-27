<template>
  <div class="page-content">
    <div class="watchlist-header">
      <h1>My Watchlist</h1>
      <p class="subtitle" v-if="watchlistStore.getWatchlistCount() > 0">
        {{ watchlistStore.getWatchlistCount() }} movie{{ watchlistStore.getWatchlistCount() !== 1 ? 's' : '' }}
      </p>
    </div>

    <div v-if="watchlistStore.getWatchlistCount() === 0" class="empty-state">
      <div class="empty-icon">🎬</div>
      <h2>Your watchlist is empty</h2>
      <p>Start adding movies to keep track of what you want to watch.</p>
      <router-link to="/" class="cta-button">Browse Movies</router-link>
    </div>

    <div v-else class="watchlist-container">
      <MovieList
        title="Saved Movies"
        :movies="watchlistStore.watchlist"
        :loading="false"
        emptyMessage="No movies in your watchlist."
      />

      <button class="clear-all-btn" @click="confirmClear">Clear Watchlist</button>
    </div>
  </div>
</template>

<script setup>
import { useWatchlistStore } from '../store/watchlistStore'
import MovieList from '../components/MovieList.vue'

const watchlistStore = useWatchlistStore()

const confirmClear = () => {
  if (confirm('Are you sure you want to clear your entire watchlist?')) {
    watchlistStore.clearAll()
  }
}
</script>

<style scoped>
.page-content {
  display: grid;
  gap: 2rem;
}

.watchlist-header {
  display: grid;
  gap: 0.5rem;
}

h1 {
  margin: 0;
  font-size: clamp(2rem, 3vw, 2.75rem);
  color: #f8fafc;
}

.subtitle {
  margin: 0;
  color: #94a3b8;
  font-size: 1.05rem;
}

.empty-state {
  text-align: center;
  padding: 3rem 2rem;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.12);
  border-radius: 24px;
  display: grid;
  gap: 1rem;
}

.empty-icon {
  font-size: 4rem;
}

.empty-state h2 {
  margin: 0;
  color: #f8fafc;
}

.empty-state p {
  margin: 0;
  color: #cbd5e1;
  max-width: 500px;
  margin: 0 auto;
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
  margin: 0 auto;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(56, 189, 248, 0.4);
}

.watchlist-container {
  display: grid;
  gap: 2rem;
}

.clear-all-btn {
  align-self: start;
  padding: 0.75rem 1.5rem;
  background: rgba(220, 38, 38, 0.12);
  color: #fecaca;
  border: 1px solid rgba(248, 113, 113, 0.3);
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.clear-all-btn:hover {
  background: rgba(220, 38, 38, 0.2);
  border-color: rgba(248, 113, 113, 0.5);
}
</style>
