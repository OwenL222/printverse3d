// API Configuration
// In production, set VITE_API_URL environment variable
// Example: VITE_API_URL=https://api.printverse3d.co
// If not set, defaults to current origin (same domain)
const API_BASE_URL = import.meta.env.VITE_API_URL || ''

export const API_URL = API_BASE_URL || ''
