const movies = [
  {
    id: 1,
    title: 'Skyline Hunter',
    poster_path: 'https://picsum.photos/seed/skylinehunter/342/513',
    backdrop_path: 'https://picsum.photos/seed/skylinehunter-bg/1280/720',
    release_date: '2025-03-12',
    vote_average: 8.1,
    vote_count: 4182,
    overview: 'An elite pilot navigates a dangerous aerial competition while uncovering a global conspiracy.',
    runtime: 128,
    tagline: 'The sky is only the beginning.',
    popularity: 93.5,
    genres: [
      { id: 28, name: 'Action' },
      { id: 12, name: 'Adventure' },
    ],
    cast: [
      { cast_id: 1, character: 'Mia Kessel', name: 'Ava Stone', profile_path: '' },
      { cast_id: 2, character: 'Commander Ray', name: 'Noah Grant', profile_path: '' },
      { cast_id: 3, character: 'Talia Marks', name: 'Sofia Lopez', profile_path: '' },
      { cast_id: 4, character: 'Chief Hale', name: 'Marcus Dane', profile_path: '' },
    ],
  },
  {
    id: 2,
    title: 'Midnight Sonata',
    poster_path: 'https://picsum.photos/seed/midnightsonata/342/513',
    backdrop_path: 'https://picsum.photos/seed/midnightsonata-bg/1280/720',
    release_date: '2024-11-02',
    vote_average: 7.9,
    vote_count: 3294,
    overview: 'A world-class pianist returns home to face family secrets and a final performance that could change everything.',
    runtime: 112,
    tagline: 'A melody written in the dark.',
    popularity: 76.8,
    genres: [
      { id: 18, name: 'Drama' },
      { id: 10402, name: 'Music' },
    ],
    cast: [
      { cast_id: 5, character: 'Elena Cruz', name: 'Maya Chen', profile_path: '' },
      { cast_id: 6, character: 'Lucas Reed', name: 'Ethan Brooks', profile_path: '' },
      { cast_id: 7, character: 'Iris Powell', name: 'Nina Park', profile_path: '' },
    ],
  },
  {
    id: 3,
    title: 'Neon Outlaws',
    poster_path: 'https://picsum.photos/seed/neonoutlaws/342/513',
    backdrop_path: 'https://picsum.photos/seed/neonoutlaws-bg/1280/720',
    release_date: '2024-08-19',
    vote_average: 8.5,
    vote_count: 5021,
    overview: 'A street racer and a rogue cop team up to take down a corrupt corporate syndicate in a neon-lit megacity.',
    runtime: 135,
    tagline: 'Ride faster. Strike harder.',
    popularity: 98.2,
    genres: [
      { id: 878, name: 'Sci-Fi' },
      { id: 28, name: 'Action' },
    ],
    cast: [
      { cast_id: 8, character: 'Ryder Kade', name: 'Zane Vega', profile_path: '' },
      { cast_id: 9, character: 'Detective Vale', name: 'Mila Ortiz', profile_path: '' },
      { cast_id: 10, character: 'Knox', name: 'Jasper Cole', profile_path: '' },
    ],
  },
  {
    id: 4,
    title: 'Hidden Atlas',
    poster_path: 'https://picsum.photos/seed/hiddenatlas/342/513',
    backdrop_path: 'https://picsum.photos/seed/hiddenatlas-bg/1280/720',
    release_date: '2025-01-17',
    vote_average: 7.6,
    vote_count: 2845,
    overview: 'A cartographer discovers an ancient map that leads her on a globe-spanning adventure through hidden civilizations.',
    runtime: 121,
    tagline: 'Every journey starts with a page.',
    popularity: 81.4,
    genres: [
      { id: 12, name: 'Adventure' },
      { id: 9648, name: 'Mystery' },
    ],
    cast: [
      { cast_id: 11, character: 'Cass Harper', name: 'Leila Morgan', profile_path: '' },
      { cast_id: 12, character: 'Rian Ellis', name: 'Theo Grant', profile_path: '' },
      { cast_id: 13, character: 'Professor Ames', name: 'Clara Finch', profile_path: '' },
    ],
  },
  {
    id: 5,
    title: 'Echoes of Orion',
    poster_path: 'https://picsum.photos/seed/echoesoforion/342/513',
    backdrop_path: 'https://picsum.photos/seed/echoesoforion-bg/1280/720',
    release_date: '2024-12-05',
    vote_average: 8.3,
    vote_count: 3710,
    overview: 'In orbit around a distant planet, an astronaut team races to stop a mysterious signal from triggering a cosmic event.',
    runtime: 142,
    tagline: 'Beyond the stars, the signal waits.',
    popularity: 88.9,
    genres: [
      { id: 878, name: 'Sci-Fi' },
      { id: 53, name: 'Thriller' },
    ],
    cast: [
      { cast_id: 14, character: 'Commander Hale', name: 'Jonah Pierce', profile_path: '' },
      { cast_id: 15, character: 'Mila Rowan', name: 'Dani Rivera', profile_path: '' },
      { cast_id: 16, character: 'Dr. Park', name: 'Hana Lee', profile_path: '' },
    ],
  },
  {
    id: 6,
    title: 'The Last Ledger',
    poster_path: 'https://picsum.photos/seed/thelastledger/342/513',
    backdrop_path: 'https://picsum.photos/seed/thelastledger-bg/1280/720',
    release_date: '2024-09-28',
    vote_average: 7.8,
    vote_count: 2481,
    overview: 'A forensic accountant uncovers money laundering that reaches the highest levels of power.',
    runtime: 116,
    tagline: 'The truth is written in the numbers.',
    popularity: 74.2,
    genres: [
      { id: 80, name: 'Crime' },
      { id: 53, name: 'Thriller' },
    ],
    cast: [
      { cast_id: 17, character: 'Nora Blake', name: 'Arielle Scott', profile_path: '' },
      { cast_id: 18, character: 'Senator Hale', name: 'Victor Ward', profile_path: '' },
      { cast_id: 19, character: 'Daniel Price', name: 'Marcus Finch', profile_path: '' },
    ],
  },
]

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms))

const createInlinePoster = (title = 'No Image') => {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<svg xmlns="http://www.w3.org/2000/svg" width="342" height="513">` +
    `<rect width="100%" height="100%" fill="#0f172a"/>` +
    `<text x="50%" y="42%" dominant-baseline="middle" text-anchor="middle" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="28">${title}</text>` +
    `<text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="18">Poster</text>` +
    `</svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

const createImageUrl = (path, title) => {
  if (!path) {
    return createInlinePoster(title)
  }

  if (typeof path === 'string' && path.startsWith('http')) {
    return path
  }

  if (typeof path === 'string' && path.startsWith('/')) {
    return `https://image.tmdb.org/t/p/w342${path}`
  }

  return createInlinePoster(title)
}

export const getTrendingMovies = async () => {
  await delay()
  return movies.slice(0, 6)
}

export const getTopRatedMovies = async () => {
  await delay()
  const sorted = [...movies].sort((a, b) => b.vote_average - a.vote_average)
  return sorted.slice(0, 6)
}

export const searchMovies = async (query) => {
  await delay()
  const normalized = String(query).trim().toLowerCase()
  const results = movies.filter((movie) => movie.title.toLowerCase().includes(normalized))
  return {
    results,
    total_results: results.length,
  }
}

export const getMovieDetail = async (id) => {
  await delay()
  const movie = movies.find((item) => item.id === Number(id))
  if (!movie) {
    throw new Error('Movie not found')
  }
  return movie
}

export const getMovieCredits = async (id) => {
  await delay()
  const movie = movies.find((item) => item.id === Number(id))
  return {
    cast: movie?.cast || [],
  }
}

export const getMovieImageUrl = createImageUrl
