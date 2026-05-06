import { defineStore } from 'pinia'
import { getTrendingMovies, getTopRatedMovies, getMovieDetail, getMovieCredits, getMovieVideos, getGenres, discoverMovies } from '../services/movieApi'

export const useMoviesStore = defineStore('movies', {
  state: () => ({
    trendingMovies: [],
    topRatedMovies: [],
    genreMovies: {}, // Maps genre ID to movie list
    selectedMovie: null,
    movieCredits: [],
    movieVideos: [],
    genres: [],
    currentRegion: 'all', // 'all', 'hollywood', 'bollywood', 'anime'
    genreLoadingStates: {}, // Tracks loading state per genre
    loadingTrending: false,
    loadingTopRated: false,
    loadingDetail: false,
    loadingCredits: false,
    loadingVideos: false,
    loadingGenres: false,
    errorTrending: null,
    errorTopRated: null,
    errorDetail: null,
    errorCredits: null,
    errorVideos: null,
    errorGenres: null,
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
    async fetchMoviesForGenre(genreId, genreName) {
      this.genreLoadingStates[genreId] = true
      try {
        const filterParams = { with_genres: genreId.toString() }
        
        // Apply region-specific filters
        if (this.currentRegion === 'hollywood') {
          filterParams.region = 'US'
          filterParams.with_original_language = 'en'
        } else if (this.currentRegion === 'bollywood') {
          filterParams.region = 'IN'
          filterParams.with_original_language = 'hi'
        } else if (this.currentRegion === 'anime') {
          filterParams.with_genres = '16' // Animation genre
        }

        const result = await discoverMovies(filterParams)
        this.genreMovies[genreId] = {
          name: genreName,
          movies: result.results,
        }
      } catch (error) {
        console.error(`Failed to fetch movies for genre ${genreId}:`, error)
        this.genreMovies[genreId] = { name: genreName, movies: [] }
      } finally {
        this.genreLoadingStates[genreId] = false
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
    async fetchMovieVideos(id) {
      this.loadingVideos = true
      this.errorVideos = null
      try {
        this.movieVideos = await getMovieVideos(id)
      } catch (error) {
        this.errorVideos = 'Unable to load movie videos.'
        this.movieVideos = []
      } finally {
        this.loadingVideos = false
      }
    },
    async fetchGenres() {
      this.loadingGenres = true
      this.errorGenres = null
      try {
        this.genres = await getGenres()
      } catch (error) {
        this.errorGenres = 'Unable to load genres.'
        this.genres = []
      } finally {
        this.loadingGenres = false
      }
    },
    setCurrentRegion(region) {
      this.currentRegion = region
      this.genreMovies = {} // Clear genre movies when region changes
    },
    clearSelectedMovie() {
      this.selectedMovie = null
      this.movieCredits = []
      this.movieVideos = []
      this.errorDetail = null
      this.errorCredits = null
      this.errorVideos = null
    },
  },
})
