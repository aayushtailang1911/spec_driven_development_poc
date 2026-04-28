/**
 * Utility function to add delay (useful for simulating network latency)
 */
export const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms))
