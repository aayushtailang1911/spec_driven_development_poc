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
    errorTrending: null,
    errorTopRated: null,
    errorDetail: null,
    errorCredits: null,
  }),
  actions: {
    async fetchTrendingMovies() {
      this.loadingTrending = true
      this.errorTrending = null
      try {
        this.trendingMovies = await getTrendingMovies()
      } catch (error) {
        this.errorTrending = error?.response?.data?.status_message || 'Unable to load trending movies.'
      } finally {
        this.loadingTrending = false
      }
    },
    async fetchTopRatedMovies() {
      this.loadingTopRated = true
      this.errorTopRated = null
      try {
        this.topRatedMovies = await getTopRatedMovies()
      } catch (error) {
        this.errorTopRated = error?.response?.data?.status_message || 'Unable to load top rated movies.'
      } finally {
        this.loadingTopRated = false
      }
    },
    async fetchMovieDetail(id) {
      this.loadingDetail = true
      this.errorDetail = null
      try {
        this.selectedMovie = await getMovieDetail(id)
      } catch (error) {
        this.errorDetail = 'Unable to load movie details.'
      } finally {
        this.loadingDetail = false
      }
    },
    async fetchMovieCredits(id) {
      this.loadingCredits = true
      this.errorCredits = null
      try {
        const credits = await getMovieCredits(id)
        this.movieCredits = credits.cast.slice(0, 8)
      } catch (error) {
        this.errorCredits = 'Unable to load movie cast.'
      } finally {
        this.loadingCredits = false
      }
    },
    clearSelectedMovie() {
      this.selectedMovie = null
      this.movieCredits = []
      this.errorDetail = null
      this.errorCredits = null
    },
  },
})
