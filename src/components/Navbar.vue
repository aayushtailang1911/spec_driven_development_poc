<template>
  <nav class="navbar">
    <router-link to="/" class="brand">
      <span class="icon">🎬</span>
      <span class="brand-text">VOD</span>
    </router-link>
    <ul class="links">
      <li>
        <router-link to="/" active-class="active">Home</router-link>
      </li>
      <li>
        <router-link to="/search" active-class="active">Search</router-link>
      </li>
      <li>
        <router-link to="/watchlist" active-class="active" class="watchlist-link">
          ♥ Watchlist
          <span v-if="watchlistStore.getWatchlistCount() > 0" class="badge">
            {{ watchlistStore.getWatchlistCount() }}
          </span>
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { useWatchlistStore } from '../store/watchlistStore'

const watchlistStore = useWatchlistStore()
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background: rgba(5, 10, 25, 0.95);
  border-bottom: 1px solid rgba(125, 211, 252, 0.15);
  backdrop-filter: blur(8px);
  position: sticky;
  top: 0;
  z-index: 100;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.3rem;
  font-weight: 700;
  color: #f8fafc;
  text-decoration: none;
  transition: color 0.3s;
}

.brand:hover {
  color: #7dd3fc;
}

.icon {
  font-size: 1.5rem;
  display: block;
}

.brand-text {
  letter-spacing: 0.1em;
}

.links {
  display: flex;
  gap: 1.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
  align-items: center;
}

.links a {
  color: #cbd5e1;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s, border-bottom 0.3s;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid transparent;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.links a.active {
  color: #7dd3fc;
  border-bottom-color: #7dd3fc;
}

.links a:hover {
  color: #bae6fd;
}

.watchlist-link {
  position: relative;
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #ec4899, #f472b6);
  color: #fff;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  margin-left: 0.25rem;
}

.watchlist-link.active .badge {
  background: linear-gradient(135deg, #f472b6, #fbcfe8);
  color: #ec4899;
}
</style>
