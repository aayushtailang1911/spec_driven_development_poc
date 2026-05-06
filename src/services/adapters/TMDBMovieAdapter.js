/**
 * TMDB Movie Adapter - Real API implementation using The Movie Database (TMDB)
 */
import { BaseMovieAdapter } from './BaseMovieAdapter'
import { withTimeout } from '../../utils/urlHelper'

const API_BASE_URL = import.meta.env.VITE_TMDB_API_BASE_URL || 'https://api.themoviedb.org/3'
const API_TOKEN = import.meta.env.VITE_TMDB_API_KEY

// Validate API token exists
if (!API_TOKEN) {
  console.warn('⚠️ TMDB API token not found. Please set VITE_TMDB_API_KEY in .env')
}

/**
 * Helper to build TMDB API URLs with required parameters
 */
const buildUrl = (endpoint, params = {}) => {
  const url = new URL(`${API_BASE_URL}${endpoint}`)
  url.searchParams.append('language', 'en-US')
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, value)
    }
  })
  
  return url.toString()
}

/**
 * Helper to get authorization headers for v4 Bearer Token authentication
 */
const getAuthHeaders = () => {
  return {
    Authorization: `Bearer ${API_TOKEN}`,
    'Content-Type': 'application/json;charset=utf-8',
  }
}

/**
 * Helper to normalize TMDB movie response to adapter format
 */
const normalizeMovie = (movie) => {
  return {
    id: movie.id,
    title: movie.title || 'Unknown Title',
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date || '',
    vote_average: movie.vote_average || 0,
    vote_count: movie.vote_count || 0,
    overview: movie.overview || '',
    popularity: movie.popularity || 0,
    genre_ids: movie.genre_ids || [],
    genres: movie.genres || [],
  }
}

/**
 * Helper to normalize credits response
 */
const normalizeCast = (person) => {
  return {
    cast_id: person.cast_id,
    character: person.character || 'Unknown',
    name: person.name || 'Unknown Actor',
    profile_path: person.profile_path,
  }
}

export class TMDBMovieAdapter extends BaseMovieAdapter {
  /**
   * Fetch trending movies from TMDB
   */
  async getTrendingMovies(page = 1) {
    try {
      const url = buildUrl('/trending/movie/day', { page })
      const response = await withTimeout(fetch(url, { headers: getAuthHeaders() }))
      
      if (!response.ok) {
        throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
      }
      
      const data = await response.json()
      return (data.results || []).map(normalizeMovie)
    } catch (error) {
      console.error('Failed to fetch trending movies:', error)
      throw error
    }
  }

  /**
   * Fetch top rated movies from TMDB
   */
  async getTopRatedMovies(page = 1) {
    try {
      const url = buildUrl('/movie/top_rated', { page })
      const response = await withTimeout(fetch(url, { headers: getAuthHeaders() }))
      
      if (!response.ok) {
        throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
      }
      
      const data = await response.json()
      return (data.results || []).map(normalizeMovie)
    } catch (error) {
      console.error('Failed to fetch top rated movies:', error)
      throw error
    }
  }

  /**
   * Search movies by query
   */
  async searchMovies(query, page = 1) {
    if (!query || query.trim().length === 0) {
      return {
        results: [],
        page: 1,
        total_pages: 0,
        total_results: 0,
      }
    }

    try {
      const url = buildUrl('/search/movie', {
        query: query.trim(),
        page,
        include_adult: false,
      })
      const response = await withTimeout(fetch(url, { headers: getAuthHeaders() }))
      
      if (!response.ok) {
        throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
      }
      
      const data = await response.json()
      return {
        results: (data.results || []).map(normalizeMovie),
        total_results: data.total_results || 0,
        page: data.page || 1,
        total_pages: data.total_pages || 1,
      }
    } catch (error) {
      console.error('Failed to search movies:', error)
      throw error
    }
  }

  /**
   * Fetch detailed information for a specific movie
   */
  async getMovieDetail(id) {
    if (!id) {
      throw new Error('Movie ID is required')
    }

    try {
      const url = buildUrl(`/movie/${id}`)
      const response = await withTimeout(fetch(url, { headers: getAuthHeaders() }))
      
      if (!response.ok) {
        throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
      }
      
      const data = await response.json()
      return {
        ...normalizeMovie(data),
        runtime: data.runtime || null,
        tagline: data.tagline || '',
        genres: (data.genres || []).map(genre => ({
          id: genre.id,
          name: genre.name,
        })),
        budget: data.budget || 0,
        revenue: data.revenue || 0,
        status: data.status || '',
      }
    } catch (error) {
      console.error(`Failed to fetch movie detail for ID ${id}:`, error)
      throw error
    }
  }

  /**
   * Fetch cast and crew information for a specific movie
   */
  async getMovieCredits(id) {
    if (!id) {
      throw new Error('Movie ID is required')
    }

    try {
      const url = buildUrl(`/movie/${id}/credits`)
      const response = await withTimeout(fetch(url, { headers: getAuthHeaders() }))
      
      if (!response.ok) {
        throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
      }
      
      const data = await response.json()
      return {
        cast: (data.cast || [])
          .slice(0, 20) // Limit to top 20 cast members
          .map(normalizeCast),
        crew: (data.crew || [])
          .slice(0, 10)
          .map(person => ({
            id: person.id,
            name: person.name,
            job: person.job,
            department: person.department,
          })),
      }
    } catch (error) {
      console.error(`Failed to fetch credits for movie ID ${id}:`, error)
      throw error
    }
  }

  /**
   * Fetch videos (trailers) for a specific movie
   */
  async getMovieVideos(id) {
    if (!id) {
      throw new Error('Movie ID is required')
    }

    try {
      const url = buildUrl(`/movie/${id}/videos`)
      const response = await withTimeout(fetch(url, { headers: getAuthHeaders() }))
      
      if (!response.ok) {
        throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
      }
      
      const data = await response.json()
      // Filter for YouTube trailers and teasers
      const videos = (data.results || [])
        .filter(video => video.site === 'YouTube' && (video.type === 'Trailer' || video.type === 'Teaser'))
        .map(video => ({
          id: video.id,
          key: video.key,
          name: video.name,
          type: video.type,
          site: video.site,
        }))
      
      return videos
    } catch (error) {
      console.error(`Failed to fetch videos for movie ID ${id}:`, error)
      throw error
    }
  }

  /**
   * Discover movies with filters (genre, region, language)
   */
  async discoverMovies(filters = {}, page = 1) {
    try {
      const params = {
        page,
        sort_by: 'popularity.desc',
        ...filters,
      }

      const url = buildUrl('/discover/movie', params)
      const response = await withTimeout(fetch(url, { headers: getAuthHeaders() }))
      
      if (!response.ok) {
        throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
      }
      
      const data = await response.json()
      return {
        results: (data.results || []).map(normalizeMovie),
        total_results: data.total_results || 0,
        page: data.page || 1,
        total_pages: data.total_pages || 1,
      }
    } catch (error) {
      console.error('Failed to discover movies:', error)
      throw error
    }
  }

  /**
   * Get list of movie genres
   */
  async getGenres() {
    try {
      const url = buildUrl('/genre/movie/list')
      const response = await withTimeout(fetch(url, { headers: getAuthHeaders() }))
      
      if (!response.ok) {
        throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
      }
      
      const data = await response.json()
      return (data.genres || []).map(genre => ({
        id: genre.id,
        name: genre.name,
      }))
    } catch (error) {
      console.error('Failed to fetch genres:', error)
      throw error
    }
  }

  /**
   * Get image URL (inherited from base, but can be overridden if needed)
   */
  getImageUrl(path, title) {
    if (!path) {
      return null
    }
    if (typeof path === 'string' && path.startsWith('/')) {
      return `https://image.tmdb.org/t/p/w342${path}`
    }
    return path
  }
}

// Export singleton instance
export const tmdbMovieAdapter = new TMDBMovieAdapter()
