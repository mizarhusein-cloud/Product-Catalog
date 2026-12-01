import catalog from '../data/catalog.json'

const SIMULATED_DELAY_MS = 300

/**
 * Simulates fetching the catalog from a remote API.
 * Resolves with the dummy JSON data after a short delay.
 */
export function fetchCatalog() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(catalog), SIMULATED_DELAY_MS)
  })
}
