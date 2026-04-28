import { createRouter, createWebHistory } from 'vue-router'

/**
 * Lazy load pages for code splitting and better performance
 */
const HomePage = () => import('../pages/HomePage.vue')
const SearchPage = () => import('../pages/SearchPage.vue')
const MovieDetailPage = () => import('../pages/MovieDetailPage.vue')
const WatchlistPage = () => import('../pages/WatchlistPage.vue')

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/search', name: 'Search', component: SearchPage },
  { path: '/movie/:id', name: 'MovieDetail', component: MovieDetailPage, props: true },
  { path: '/watchlist', name: 'Watchlist', component: WatchlistPage },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

/**
 * Global error handling for route navigation
 */
router.onError((error) => {
  console.error('Router error:', error)
})

export default router
