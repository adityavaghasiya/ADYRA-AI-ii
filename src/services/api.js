import axios from 'axios'

// Future API-ready client. The application currently uses local mock data only.
export const api = axios.create({ baseURL: '/api', timeout: 10000 })
