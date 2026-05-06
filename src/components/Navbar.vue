<template>
  <nav class="navbar">
    <!-- Left: Brand -->
    <router-link to="/" class="brand">
      <span class="icon">🎬</span>
      <span class="brand-text">VOD</span>
    </router-link>

    <!-- Center: Search Bar -->
    <div class="navbar-search">
      <form class="search-form" @submit.prevent="submitSearch">
        <input
          type="text"
          v-model="searchQuery"
          @input="onSearchInput"
          placeholder="Search movies..."
          aria-label="Search movies in navbar"
          class="search-input"
        />
      </form>
    </div>

    <!-- Right: Navigation Links -->
    <ul class="links">
      <li>
        <router-link to="/" active-class="active">Home</router-link>
      </li>
      <li>
        <router-link to="/watchlist" active-class="active" class="watchlist-link">
          Watchlist
          <span v-if="watchlistStore.getWatchlistCount() > 0" class="badge">
            {{ watchlistStore.getWatchlistCount() }}
          </span>
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useWatchlistStore } from '../store/watchlistStore'

const router = useRouter()
const watchlistStore = useWatchlistStore()
const searchQuery = ref('')

const submitSearch = () => {
  const query = searchQuery.value.trim()
  if (!query) return
  searchQuery.value = ''
  router.push({ name: 'Home', query: { q: query } })
}

const onSearchInput = () => {
  const query = searchQuery.value.trim()
  // Only navigate if at least 3 characters
  if (query.length >= 3) {
    router.push({ name: 'Home', query: { q: query } })
  } else if (query.length === 0) {
    // Clear search if input is empty
    router.push({ name: 'Home' })
  }
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 0.75rem 1.5rem;
  background: rgba(5, 10, 25, 0.95);
  border-bottom: 1px solid rgba(125, 211, 252, 0.15);
  backdrop-filter: blur(8px);
  position: sticky;
  top: 0;
  z-index: 100;
  flex-wrap: wrap;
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

.navbar-search {
  flex: 1;
  min-width: 200px;
  max-width: 400px;
  margin: 0 1rem;
}

.search-form {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(148, 163, 184, 0.26);
  border-radius: 999px;
  padding: 0.4rem 0.8rem;
  transition: all 0.3s;
}

.search-form:focus-within {
  border-color: rgba(125, 211, 252, 0.6);
  background: rgba(15, 23, 42, 0.95);
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  color: #f8fafc;
  font-size: 0.95rem;
  padding: 0.5rem 0.5rem;
  outline: none;
}

.search-input::placeholder {
  color: #64748b;
}

.search-btn {
  border: none;
  background: transparent;
  color: #7dd3fc;
  cursor: pointer;
  font-size: 1rem;
  padding: 0.4rem 0.6rem;
  transition: color 0.3s;
  display: flex;
  align-items: center;
}

.search-btn:hover {
  color: #bae6fd;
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

@media (max-width: 1024px) {
  .navbar {
    gap: 1rem;
    padding: 0.75rem 1rem;
  }

  .brand {
    font-size: 1.1rem;
  }

  .brand-text {
    display: none;
  }

  .navbar-search {
    max-width: 250px;
  }

  .links {
    gap: 1rem;
  }
}

@media (max-width: 768px) {
  .navbar {
    gap: 0.75rem;
    padding: 0.75rem;
  }

  .navbar-search {
    order: 3;
    flex-basis: 100%;
    max-width: none;
    margin: 0.75rem 0 0 0;
  }

  .search-form {
    width: 100%;
  }

  .links {
    gap: 0.75rem;
    font-size: 0.9rem;
  }

  .links a {
    padding-bottom: 0.25rem;
  }

  .badge {
    min-width: 20px;
    height: 20px;
    font-size: 0.75rem;
  }
}
</style>
