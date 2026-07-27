import api from './api'

export function listBooks({ title = '', page = 0, size = 10 } = {}) {
  return api.get('/books', { params: { title: title || undefined, page, size } }).then((res) => res.data)
}

export function getBook(id) {
  return api.get(`/books/${id}`).then((res) => res.data)
}

export function createBook(payload) {
  return api.post('/books/create', payload).then((res) => res.data)
}

export function updateBook(id, payload) {
  return api.put(`/books/${id}`, payload).then((res) => res.data)
}

export function deleteBook(id) {
  return api.delete(`/books/${id}`)
}
