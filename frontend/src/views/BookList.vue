<template>
  <div>
    <div class="page-header">
      <h1>Livros</h1>
      <router-link class="btn" to="/books/new">+ Novo livro</router-link>
    </div>

    <div class="card">
      <input
        v-model="searchTitle"
        type="text"
        placeholder="Buscar por título..."
        class="search-input"
        @input="handleSearchInput"
      />

      <p v-if="loading">Carregando...</p>
      <p v-else-if="errorMessage" class="error-message">{{ errorMessage }}</p>
      <p v-else-if="books.length === 0">Nenhum livro encontrado.</p>

      <table v-else class="book-table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Ano</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="book in books" :key="book.id">
            <td>{{ book.title }}</td>
            <td>{{ book.author }}</td>
            <td>{{ book.year || '-' }}</td>
            <td class="actions">
              <router-link class="link" :to="`/books/${book.id}/edit`">Editar</router-link>
              <button class="btn-link danger" @click="handleDelete(book)">Excluir</button>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="!loading && totalPages > 1" class="pagination">
        <button class="btn btn-secondary" :disabled="page === 0" @click="goToPage(page - 1)">
          Anterior
        </button>
        <span>Página {{ page + 1 }} de {{ totalPages }}</span>
        <button class="btn btn-secondary" :disabled="page + 1 >= totalPages" @click="goToPage(page + 1)">
          Próxima
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { listBooks, deleteBook } from '@/services/books'

export default {
  name: 'BookListView',
  data() {
    return {
      books: [],
      page: 0,
      totalPages: 0,
      searchTitle: '',
      loading: false,
      errorMessage: '',
      searchTimeout: null
    }
  },
  created() {
    this.fetchBooks()
  },
  methods: {
    async fetchBooks() {
      this.loading = true
      this.errorMessage = ''

      try {
        const data = await listBooks({ title: this.searchTitle, page: this.page, size: 10 })
        this.books = data.content
        this.totalPages = data.totalPages
      } catch (err) {
        this.errorMessage = 'Não foi possível carregar os livros'
      } finally {
        this.loading = false
      }
    },
    handleSearchInput() {
      clearTimeout(this.searchTimeout)
      this.searchTimeout = setTimeout(() => {
        this.page = 0
        this.fetchBooks()
      }, 400)
    },
    goToPage(newPage) {
      this.page = newPage
      this.fetchBooks()
    },
    async handleDelete(book) {
      if (!confirm(`Excluir o livro "${book.title}"?`)) {
        return
      }

      try {
        await deleteBook(book.id)
        this.fetchBooks()
      } catch (err) {
        alert('Não foi possível excluir o livro')
      }
    }
  }
}
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.page-header h1 {
  font-size: 1.5rem;
  margin: 0;
}

.search-input {
  width: 100%;
  margin-bottom: 1rem;
}

.book-table {
  width: 100%;
  border-collapse: collapse;
}

.book-table th,
.book-table td {
  text-align: left;
  padding: 0.6rem 0.4rem;
  border-bottom: 1px solid #eee;
}

.actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.link {
  color: #2c3e50;
}

.btn-link {
  background: none;
  border: none;
  padding: 0;
  text-decoration: underline;
  font-size: 0.9rem;
}

.btn-link.danger {
  color: #c0392b;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
}
</style>
