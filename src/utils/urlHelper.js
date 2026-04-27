/**
 * Utility function to safely check if a string is a valid URL
 */
export const isValidUrl = (string) => {
  try {
    return typeof string === 'string' && (string.startsWith('http') || new URL(string))
  } catch {
    return false
  }
}

/**
 * Utility function to generate responsive image with fallback
 */
export const getImageUrl = (path, defaultTitle = 'Image') => {
  if (!path) {
    return createPlaceholderSvg(defaultTitle)
  }

  if (isValidUrl(path)) {
    return path
  }

  if (typeof path === 'string' && path.startsWith('/')) {
    return `https://image.tmdb.org/t/p/w342${path}`
  }

  return createPlaceholderSvg(defaultTitle)
}

/**
 * Create inline SVG placeholder for missing images
 */
export const createPlaceholderSvg = (title = 'No Image') => {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<svg xmlns="http://www.w3.org/2000/svg" width="342" height="513">` +
    `<rect width="100%" height="100%" fill="#0f172a"/>` +
    `<text x="50%" y="42%" dominant-baseline="middle" text-anchor="middle" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="28">${title}</text>` +
    `<text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="18">Poster</text>` +
    `</svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

/**
 * Utility function for request timeout wrapper
 */
export const withTimeout = (promise, ms = 15000) => {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Request timeout')), ms)
    ),
  ])
}
