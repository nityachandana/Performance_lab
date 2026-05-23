import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function getHealthCheck() {
  const response = await api.get('/health')
  return response.data
}
