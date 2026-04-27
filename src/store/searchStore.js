import { defineStore } from 'pinia'
import { searchMovies } from '../services/movieApi'

export const useSearchStore = defineStore('search', {
  state: () => ({
    query: '',
    results: [],
    totalResults: 0,
    loading: false,
    error: null,
  }),
  actions: {
    async searchMoviesByTitle(query) {
      if (!query?.trim()) {
        this.results = []
        this.totalResults = 0
        this.query = ''
        return
      }
      this.loading = true
      this.error = null
      this.query = query
      try {
        const data = await searchMovies(query)
        this.results = data.results
        this.totalResults = data.total_results
      } catch (error) {
        this.error = error?.response?.data?.status_message || 'Unable to fetch search results.'
      } finally {
        this.loading = false
      }
    },
    clearSearch() {
      this.query = ''
      this.results = []
      this.totalResults = 0
      this.error = null
      this.loading = false
    },
  },
})
