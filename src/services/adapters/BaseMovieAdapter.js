/**
 * Base Movie Adapter - defines the interface for movie data sources
 */
export class BaseMovieAdapter {
  async getTrendingMovies() {
    throw new Error('getTrendingMovies() not implemented')
  }

  async getTopRatedMovies() {
    throw new Error('getTopRatedMovies() not implemented')
  }

  async searchMovies(query) {
    throw new Error('searchMovies() not implemented')
  }

  async getMovieDetail(id) {
    throw new Error('getMovieDetail() not implemented')
  }

  async getMovieCredits(id) {
    throw new Error('getMovieCredits() not implemented')
  }
}
