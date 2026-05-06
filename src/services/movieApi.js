/**
 * Movie API Service Layer
 * Abstracts the adapter pattern to provide a clean API interface
 */
import { tmdbMovieAdapter } from './adapters/TMDBMovieAdapter'
// import { fakeMovieAdapter } from './adapters/FakeMovieAdapter'

// Use TMDBMovieAdapter; can be swapped back to fakeMovieAdapter for development
const movieAdapter = tmdbMovieAdapter

export const getTrendingMovies = () => movieAdapter.getTrendingMovies()

export const getTopRatedMovies = () => movieAdapter.getTopRatedMovies()

export const searchMovies = (query) => movieAdapter.searchMovies(query)

export const getMovieDetail = (id) => movieAdapter.getMovieDetail(id)

export const getMovieCredits = (id) => movieAdapter.getMovieCredits(id)

export const getMovieVideos = (id) => movieAdapter.getMovieVideos(id)

export const getGenres = () => movieAdapter.getGenres()

export const discoverMovies = (filters) => movieAdapter.discoverMovies(filters)

export const getMovieImageUrl = (path, title) => movieAdapter.getImageUrl(path, title)
