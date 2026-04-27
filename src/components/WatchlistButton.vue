<template>
  <button
    class="watchlist-btn"
    :class="{ active: isInWatchlist }"
    @click="toggleWatchlist"
    :title="isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'"
    aria-label="Toggle watchlist"
  >
    <span v-if="isInWatchlist" class="icon">♥</span>
    <span v-else class="icon">♡</span>
    <span class="label">{{ isInWatchlist ? 'Saved' : 'Save' }}</span>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useWatchlistStore } from '../store/watchlistStore'

const props = defineProps({
  movie: {
    type: Object,
    required: true,
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const watchlistStore = useWatchlistStore()

const isInWatchlist = computed(() => watchlistStore.isInWatchlist(props.movie.id))

const toggleWatchlist = () => {
  watchlistStore.toggleWatchlist(props.movie)
}
</script>

<style scoped>
.watchlist-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.2rem;
  background: rgba(56, 189, 248, 0.12);
  color: #bae6fd;
  border: 1px solid rgba(56, 189, 248, 0.3);
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.95rem;
}

.watchlist-btn:hover {
  background: rgba(56, 189, 248, 0.2);
  border-color: rgba(56, 189, 248, 0.6);
  transform: translateY(-2px);
}

.watchlist-btn.active {
  background: rgba(236, 72, 153, 0.2);
  color: #fbcfe8;
  border-color: rgba(236, 72, 153, 0.5);
}

.watchlist-btn.active:hover {
  background: rgba(236, 72, 153, 0.3);
  border-color: rgba(236, 72, 153, 0.8);
}

.icon {
  font-size: 1.1rem;
  display: block;
}

.label {
  display: none;
}

@media (min-width: 640px) {
  .label {
    display: inline;
  }
}
</style>
