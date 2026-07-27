import axios from 'axios'

const runtimeApiUrl = window.__APP_CONFIG__?.VITE_API_URL
const configuredApiUrl = runtimeApiUrl && !runtimeApiUrl.startsWith('__') ? runtimeApiUrl : null

const api = axios.create({
  baseURL: configuredApiUrl || import.meta.env.VITE_API_URL || 'http://localhost:8080'
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api
