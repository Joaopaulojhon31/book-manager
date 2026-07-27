import api from './api'

export function login(email, password) {
  return api.post('/auth/login', { email, password }).then((res) => {
    saveSession(res.data)
    return res.data
  })
}

export function register(name, email, password) {
  return api.post('/auth/register', { name, email, password }).then((res) => {
    saveSession(res.data)
    return res.data
  })
}

export function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

export function isAuthenticated() {
  return !!localStorage.getItem('token')
}

export function getUser() {
  const raw = localStorage.getItem('user')
  return raw ? JSON.parse(raw) : null
}

function saveSession(data) {
  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify({ name: data.name, email: data.email }))
}
