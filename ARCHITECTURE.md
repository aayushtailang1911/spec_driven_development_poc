# Video on Demand Frontend Architecture

## 1. Folder Structure

Recommended Vue 3 frontend architecture for the VOD browsing application:

- `src/`
  - `components/`
    - `MovieCard.vue`
    - `MovieList.vue`
    - `SearchBar.vue`
    - `Navbar.vue`
    - `LoaderSkeleton.vue`
  - `pages/`
    - `HomePage.vue`
    - `SearchPage.vue`
    - `MovieDetailPage.vue`
  - `composables/`
    - `useMovies.js`
    - `useSearch.js`
    - `usePagination.js`
    - `useLoading.js`
  - `services/`
    - `movieApi.js`
  - `store/`
    - `moviesStore.js`
    - `searchStore.js`
  - `router/`
    - `index.js`
  - `assets/`
  - `App.vue`
  - `main.js`

---

## 2. Component Design

### MovieCard
- Displays poster image, title, release year, rating.
- Receives a movie object as props.
- Emits a navigation event or provides a router link to the movie detail page.

### MovieList
- Renders a list or grid of `MovieCard` components.
- Accepts an array of movies and a loading flag.
- Uses skeletons when data is loading.

### SearchBar
- Provides search input and submission controls.
- Emits a `search` event with the entered query.
- Can optionally debounce input for better UX.

### Loader/Skeleton
- Shows placeholder cards or rows while content loads.
- Used in `HomePage`, `SearchPage`, and `MovieDetailPage`.
- Keeps UI layout stable during API fetches.

### Navbar
- Contains the app title/logo and navigation links.
- Includes the search entry point and optional home button.
- Remains consistent across pages.

---

## 3. State Management

### Pinia Stores

#### moviesStore
- Holds trending, top-rated, and selected movie detail data.
- Responsibilities:
  - fetchTrendingMovies()
  - fetchTopRatedMovies()
  - fetchMovieDetail(movieId)
  - fetchMovieCredits(movieId)
- State:
  - `trendingMovies`
  - `topRatedMovies`
  - `selectedMovie`
  - `movieCredits`
  - `loading`
  - `error`

#### searchStore
- Manages search queries and results.
- Responsibilities:
  - searchMovies(query)
  - clearSearch()
- State:
  - `query`
  - `results`
  - `loading`
  - `error`
  - `totalResults`

---

## 4. Routing

### Routes
- `/` → `HomePage`
- `/search` → `SearchPage`
- `/movie/:id` → `MovieDetailPage`

### Router index example
- `createRouter({ history: createWebHistory(), routes })`
- `routes` contain component mapping and optional meta fields.

---

## 5. API Layer

### Centralized movie API service
- `services/movieApi.js`
- Encapsulates all movie data endpoints and request configuration.
- Exposes functions:
  - `getTrendingMovies()`
  - `getTopRatedMovies()`
  - `searchMovies(query)`
  - `getMovieDetail(id)`
  - `getMovieCredits(id)`

### Service responsibilities
- Provide movie data for the app.
- Handle request and response normalization.
- Return JSON data shaped for the store.
- Throw or return standardized error objects for failure states.

---

## 6. Data Flow

### Flow Overview
1. Page component mounts.
2. Page triggers store action or composable.
3. Store calls the TMDB service.
4. Service fetches remote data and returns a normalized result.
5. Store updates state with results or error.
6. Component reads store state via Pinia and renders UI.

### Home Page data flow
- `HomePage` calls `moviesStore.fetchTrendingMovies()` and `moviesStore.fetchTopRatedMovies()`.
- `moviesStore` uses `movieApi.getTrendingMovies()` and `movieApi.getTopRatedMovies()`.
- `MovieList` consumes `trendingMovies`, `topRatedMovies`, and `loading` state.

### Search Page data flow
- `SearchBar` emits a query.
- `SearchPage` calls `searchStore.searchMovies(query)`.
- `searchStore` uses `movieApi.searchMovies(query)`.
- `MovieList` consumes `searchStore.results` and `searchStore.loading`.

### Movie Detail Page data flow
- `MovieDetailPage` calls `moviesStore.fetchMovieDetail(id)` and `moviesStore.fetchMovieCredits(id)`.
- Detail data and cast are stored in `moviesStore.selectedMovie` and `moviesStore.movieCredits`.
- Detail page renders movie overview, ratings, and cast cards.

---

## 7. Component Hierarchy

Textual hierarchy for page composition:

- `App.vue`
  - `Navbar`
  - `router-view`
    - `HomePage`
      - `SearchBar`
      - `MovieList` (Trending)
        - `MovieCard` x N
      - `MovieList` (Top Rated)
        - `MovieCard` x N
    - `SearchPage`
      - `SearchBar`
      - `MovieList` (Search Results)
        - `MovieCard` x N
      - `LoaderSkeleton` (when loading)
    - `MovieDetailPage`
      - `LoaderSkeleton` (when loading)
      - `MovieDetailOverview`
      - `MovieCastList`
        - `MovieCard` or cast row items

---

## 8. Clean Architecture Diagram (Textual)

`[TMDB API]`
 → `services/movieApi.js`
 → `store/moviesStore.js` / `store/searchStore.js`
 → `pages/*Page.vue`
 → `components/*`

`App.vue`
 ├─ `Navbar`
 └─ `router-view`
     ├─ `HomePage`
     │   ├─ `SearchBar`
     │   ├─ `MovieList` (Trending)
     │   └─ `MovieList` (Top Rated)
     ├─ `SearchPage`
     │   ├─ `SearchBar`
     │   └─ `MovieList`
     └─ `MovieDetailPage`
         ├─ `LoaderSkeleton`
         ├─ `MovieDetailOverview`
         └─ `MovieCastList`

Data flow:
`API → services/movieApi → Pinia store → page component → reusable component`
