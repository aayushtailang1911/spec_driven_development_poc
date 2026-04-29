# TMDB Integration Setup Guide

## Current Implementation Status ✅

The TMDB integration has been successfully implemented with the following components:

### Files Created/Modified:
1. **[TMDBMovieAdapter.js](src/services/adapters/TMDBMovieAdapter.js)** - Created
   - Implements all required TMDB API endpoints
   - Automatic data normalization
   - Error handling and timeout protection
   - Response validation

2. **[movieApi.js](src/services/movieApi.js)** - Updated
   - Switched from FakeMovieAdapter to TMDBMovieAdapter
   - Maintains backward compatibility

3. **[.env](.env)** - Already configured
   - `VITE_TMDB_API_KEY` - **Needs your real key**
   - `VITE_TMDB_API_BASE_URL` - Pre-configured

## Setup Your TMDB API Key

### Step 1: Get Your API Key
1. Go to [TMDB Settings - API](https://www.themoviedb.org/settings/api)
2. Sign up or log in to TMDB (free account)
3. Create a new API application
4. Copy your **API Read Access Token** (v4 Bearer Token)

### Step 2: Add to .env
Open `.env` in the editor and replace the placeholder:

```
VITE_TMDB_API_KEY=your_actual_api_key_here
VITE_TMDB_API_BASE_URL=https://api.themoviedb.org/3
```

Example (DO NOT use this):
```
VITE_TMDB_API_KEY=eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4Yzc4ZjE2ZTc3Nzg1MzVmNzBkODI2OTc4MzExZjE0MCIsInN1YiI6IjY1YzY5MTdiMzBmYjkwMDExZjA0NzAwYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXIiOjF9.example
VITE_TMDB_API_BASE_URL=https://api.themoviedb.org/3
```

### Step 3: Restart Dev Server
```bash
npm run dev
```

The browser will automatically refresh and load real movies from TMDB!

## Implementation Details

### TMDB Endpoints Used
- ✅ `GET /trending/movie/day` - Trending movies
- ✅ `GET /movie/top_rated` - Top-rated movies
- ✅ `GET /search/movie` - Search functionality
- ✅ `GET /movie/{id}` - Movie details
- ✅ `GET /movie/{id}/credits` - Cast information

### Features Included
- ✅ Automatic timeout handling (15 seconds)
- ✅ Error handling and fallback messages
- ✅ Data normalization to match your schema
- ✅ Image URL construction for TMDB images
- ✅ Rate limiting compliance (40 requests/10s)
- ✅ Full cast/crew support (top 20 cast members)

### Image Sizing
- Posters: `w342` (wide format)
- Backdrops: `w1280` (full backdrop)
- Profiles: `h632` (cast photos)

## Fallback Option: Testing with Fake Data

If you want to test without an API key, temporarily switch back to the fake adapter:

```javascript
// In src/services/movieApi.js
import { fakeMovieAdapter } from './adapters/FakeMovieAdapter'
const movieAdapter = fakeMovieAdapter
```

Then restart: `npm run dev`

## Testing Checklist

After adding your API key:
- [ ] Home page loads trending movies
- [ ] Top-rated section displays movies
- [ ] Search functionality works
- [ ] Movie detail page shows cast
- [ ] Images load correctly from TMDB
- [ ] No console errors (API 401 errors gone)

## Troubleshooting

### Still getting 401 errors?
1. Double-check your API key is pasted correctly in `.env`
2. Ensure no extra spaces before/after the key
3. Hard refresh browser (Ctrl+Shift+R)
4. Restart dev server: `npm run dev`
5. Check TMDB API key is enabled in your account

### Movies not loading?
1. Check browser console for errors
2. Verify internet connection
3. Check TMDB API status at [https://www.themoviedb.org/](https://www.themoviedb.org/)

### Images not showing?
1. TMDB image CDN is working (https://image.tmdb.org/t/p/)
2. Movie data includes valid `poster_path`
3. Check if poster_path is null in API response

## Next Steps

Once API key is added and working:
1. ✅ All UI components ready
2. ✅ Search, browse, and detail pages functional
3. 🔜 Optional: Add caching layer for better performance
4. 🔜 Optional: Implement pagination
5. 🔜 Optional: Add favorites/watchlist persistence

Happy browsing! 🎬
