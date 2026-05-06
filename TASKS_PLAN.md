# Today's Tasks Plan - VOD Movie Browser

## Overview
Comprehensive plan to enhance the movie browsing application with search integration, TMDB trailer support, carousel fixes, and genre/region filters.

---

## Task 1: Remove SearchPage & Integrate Search into HomePage ⭐⭐⭐
**Priority**: High | **Complexity**: Medium

### What to do:
1. Remove `/search` route from router
2. Remove SearchPage.vue component
3. Add search section to HomePage
4. Move SearchBar to HomePage with inline results
5. Update Navbar to link Browse → Home instead of SearchPage

### Files to modify:
- `src/router/index.js` - Remove search route
- `src/pages/HomePage.vue` - Add search functionality
- `src/components/Navbar.vue` - Update Browse link to Home
- Delete: `src/pages/SearchPage.vue`

### Benefits:
- Single page for all browsing
- Better UX flow
- Simpler navigation

---

## Task 2: TMDB APIs & Trailer Support ⭐⭐⭐
**Priority**: High | **Complexity**: High

### Available TMDB Endpoints (Free Tier):

#### Search & Discover
- ✅ `GET /search/movie` - Search by title
- ✅ `GET /trending/movie/day` - Trending movies
- ✅ `GET /movie/top_rated` - Top rated movies
- ✅ `GET /discover/movie` - Discover with filters (genres, year, language, region)

#### Movie Details
- ✅ `GET /movie/{id}` - Basic movie info
- ✅ `GET /movie/{id}/credits` - Cast/crew
- ✅ `GET /movie/{id}/videos` - **Trailers & Videos** ⭐
- ✅ `GET /movie/{id}/images` - Posters, backdrops

#### Genres
- ✅ `GET /genre/movie/list` - All available genres

#### Regions/Localization
- ✅ `GET /configuration` - Available regions, languages
- ✅ `GET /watch/providers/{movie_id}` - Where to watch (requires account)

### Trailer Implementation:
**Yes! TMDB has `/movie/{id}/videos` endpoint**
- Returns array of videos (trailers, clips, teasers)
- Filter by `type: 'Trailer'` and `site: 'YouTube'`
- Returns YouTube video key (`https://youtube.com/watch?v={key}`)

### Implementation Steps:
1. Add `getMovieVideos()` to TMDBMovieAdapter
2. Create video/trailer modal component
3. Add "Watch Trailer" button to MovieDetailPage
4. Embed YouTube player in modal

---

## Task 3: Fix Carousel Image Cropping ⭐⭐
**Priority**: High | **Complexity**: Low

### Current Issue:
- Images are cut off due to `object-fit: cover` with different aspect ratios
- Backdrop images (16:9) are being cropped

### Solution:
1. Use `object-position: center top` to show top of image
2. Increase carousel height for better visibility
3. Adjust overlay gradient to preserve visibility
4. Optional: Use responsive image sizing

### CSS Changes:
```css
.backdrop {
  object-fit: cover;
  object-position: center top;  /* Fix: show top of image */
}
```

---

## Task 4: Add Filters (Genres, Bollywood, Hollywood, Anime) ⭐⭐⭐
**Priority**: High | **Complexity**: High

### Filter Architecture:

#### 4.1 Genre Filters
- Use `/discover/movie` endpoint instead of `/trending`
- Request: `GET /discover/movie?with_genres=28` (Action)
- Available genres from `/genre/movie/list`

#### 4.2 Regional Filters
```
- Hollywood: `region=US` + `language=en-US`
- Bollywood: `region=IN` + `language=hi` (or English-Indian films)
- Anime: `with_genres=16` (Animation genre) + `region=JP`
```

### Implementation Plan:

**Step 1: Create FilterBar Component**
- Button/chip group for: All, Action, Drama, Comedy, Thriller, Horror, etc.
- Regional tabs: All, Hollywood, Bollywood, Anime
- Combine genre + region filters

**Step 2: Extend TMDB Adapter**
- Add `getGenres()` method
- Add `discoverMovies(filters)` method
- Support params: `genres`, `region`, `language`, `sort_by`, `year_range`

**Step 3: Update Store**
- Add filter state to moviesStore
- Add `fetchMoviesByFilter(genres, region)`

**Step 4: Update HomePage**
- Add FilterBar above movie lists
- Display filtered results

### Filter Combinations:
```javascript
// Hollywood
{ region: 'US', language: 'en-US' }

// Bollywood
{ region: 'IN', language: 'hi', with_genres: 'drama' }

// Anime
{ with_genres: 16, region: 'JP', language: 'ja' }

// By Genre
{ with_genres: [28, 12] } // Action + Adventure
```

---

## Task 5: Summary of Changes

### New Components to Create:
1. `src/components/FilterBar.vue` - Genre/region filter selector
2. `src/components/TrailerModal.vue` - YouTube trailer player

### Files to Modify:
1. `src/router/index.js` - Remove search route
2. `src/pages/HomePage.vue` - Add search + filters
3. `src/components/Navbar.vue` - Update links
4. `src/components/MovieCarousel.vue` - Fix image cropping
5. `src/services/adapters/TMDBMovieAdapter.js` - Add new methods
6. `src/store/moviesStore.js` - Add filter logic
7. `src/pages/MovieDetailPage.vue` - Add trailer button

### Files to Delete:
1. `src/pages/SearchPage.vue`

---

## Implementation Order:

1. ✅ **Phase 1**: Fix carousel images (quick win)
2. ✅ **Phase 2**: Remove SearchPage & integrate search into HomePage
3. ✅ **Phase 3**: Add trailer support (videos API)
4. ✅ **Phase 4**: Create FilterBar component
5. ✅ **Phase 5**: Add genre/region filtering logic

---

## Time Estimate:
- Phase 1: 15 mins
- Phase 2: 30 mins
- Phase 3: 45 mins
- Phase 4: 60 mins
- Phase 5: 60 mins
- **Total: ~3.5 hours**

---

## API Keys Required:
✅ Already configured: VITE_TMDB_API_KEY

Ready to start implementation? Which phase would you like to begin with?
