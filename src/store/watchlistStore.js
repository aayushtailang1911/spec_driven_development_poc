import { defineStore } from 'pinia'
import { useLocalStorage } from '../composables/useLocalStorage'

export const useWatchlistStore = defineStore('watchlist', () => {
  const { data: watchlist, setData: setWatchlist, clear: clearWatchlist } = useLocalStorage(
    'vod_watchlist',
    []
  )

  /**
   * Add movie to watchlist
   */
  const addToWatchlist = (movie) => {
    if (!isInWatchlist(movie.id)) {
      setWatchlist([
        ...watchlist.value,
        {
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          vote_average: movie.vote_average,
          release_date: movie.release_date,
          overview: movie.overview,
          addedAt: new Date().toISOString(),
        },
      ])
    }
  }

  /**
   * Remove movie from watchlist
   */
  const removeFromWatchlist = (movieId) => {
    setWatchlist(watchlist.value.filter((m) => m.id !== movieId))
  }

  /**
   * Check if movie is in watchlist
   */
  const isInWatchlist = (movieId) => {
    return watchlist.value.some((m) => m.id === movieId)
  }

  /**
   * Toggle movie in watchlist
   */
  const toggleWatchlist = (movie) => {
    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id)
    } else {
      addToWatchlist(movie)
    }
  }

  /**
   * Get watchlist count
   */
  const getWatchlistCount = () => {
    return watchlist.value.length
  }

  /**
   * Clear all watchlist
   */
  const clearAll = () => {
    clearWatchlist()
  }

  return {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    toggleWatchlist,
    getWatchlistCount,
    clearAll,
  }
})
