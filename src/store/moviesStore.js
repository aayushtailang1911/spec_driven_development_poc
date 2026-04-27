import { defineStore } from 'pinia'
import { getTrendingMovies, getTopRatedMovies, getMovieDetail, getMovieCredits } from '../services/movieApi'

export const useMoviesStore = defineStore('movies', {
  state: () => ({
    trendingMovies: [],
    topRatedMovies: [],
    selectedMovie: null,
    movieCredits: [],
    loadingTrending: false,
    loadingTopRated: false,
    loadingDetail: false,
    loadingCredits: false,
    error: null,
  }),
  actions: {
    async fetchTrendingMovies() {
      this.loadingTrending = true
      this.error = null
      try {
        this.trendingMovies = await getTrendingMovies()
      } catch (error) {
        this.error = error?.response?.data?.status_message || 'Unable to load trending movies.'
      } finally {
        this.loadingTrending = false
      }
    },
    async fetchTopRatedMovies() {
      this.loadingTopRated = true
      this.error = null
      try {
        this.topRatedMovies = await getTopRatedMovies()
      } catch (error) {
        this.error = error?.response?.data?.status_message || 'Unable to load top rated movies.'
      } finally {
        this.loadingTopRated = false
      }
    },
    async fetchMovieDetail(id) {
      this.loadingDetail = true
      this.error = null
      try {
        this.selectedMovie = await getMovieDetail(id)
      } catch (error) {
        this.error = 'Unable to load movie details.'
      } finally {
        this.loadingDetail = false
      }
    },
    async fetchMovieCredits(id) {
      this.loadingCredits = true
      this.error = null
      try {
        const credits = await getMovieCredits(id)
        this.movieCredits = credits.cast.slice(0, 8)
      } catch (error) {
        this.error = 'Unable to load movie cast.'
      } finally {
        this.loadingCredits = false
      }
    },
    clearSelectedMovie() {
      this.selectedMovie = null
      this.movieCredits = []
      this.error = null
    },
  },
})
