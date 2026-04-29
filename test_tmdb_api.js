/**
 * Quick test to check TMDB API response format
 */
const API_BASE_URL = 'https://api.themoviedb.org/3'
const API_TOKEN = localStorage.getItem('tmdb_token') || '[REDACTED_JSON_WEB_TOKEN_1]'

async function testTMDBApi() {
  try {
    const url = `${API_BASE_URL}/trending/movie/day?language=en-US`
    
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json;charset=utf-8',
      }
    })
    
    const data = await response.json()
    
    console.log('API Status:', response.status)
    console.log('Full Response:', data)
    
    if (data.results && data.results.length > 0) {
      console.log('First Movie:', data.results[0])
    }
    
    return data
  } catch (error) {
    console.error('Test failed:', error)
  }
}

testTMDBApi()
