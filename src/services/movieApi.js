/**
 * Movie API Service Layer
 * Abstracts the adapter pattern to provide a clean API interface
 */
import { fakeMovieAdapter } from './adapters/FakeMovieAdapter'

// Use FakeMovieAdapter by default; can be swapped for TMDB adapter
const movieAdapter = fakeMovieAdapter

export const getTrendingMovies = () => movieAdapter.getTrendingMovies()

export const getTopRatedMovies = () => movieAdapter.getTopRatedMovies()

export const searchMovies = (query) => movieAdapter.searchMovies(query)

export const getMovieDetail = (id) => movieAdapter.getMovieDetail(id)

export const getMovieCredits = (id) => movieAdapter.getMovieCredits(id)

export const getMovieImageUrl = (path, title) => movieAdapter.getImageUrl(path, title)
