<template>
  <div>
    <h1>{{ isEditing ? 'Editar livro' : 'Novo livro' }}</h1>

    <form class="card" @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="title">Título *</label>
        <input id="title" v-model="form.title" type="text" required />
      </div>

      <div class="form-group">
        <label for="author">Autor *</label>
        <input id="author" v-model="form.author" type="text" required />
      </div>

      <div class="form-group">
        <label for="year">Ano</label>
        <input id="year" v-model.number="form.year" type="number" />
      </div>

      <div class="form-group">
        <label for="description">Descrição</label>
        <textarea id="description" v-model="form.description" rows="4"></textarea>
      </div>

      <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

      <div class="form-actions">
        <button class="btn" type="submit" :disabled="saving">
          {{ saving ? 'Salvando...' : 'Salvar' }}
        </button>
        <router-link class="btn btn-secondary" to="/books">Cancelar</router-link>
      </div>
    </form>
  </div>
</template>

<script>
import { getBook, createBook, updateBook } from '@/services/books'

export default {
  name: 'BookFormView',
  data() {
    return {
      form: {
        title: '',
        author: '',
        year: null,
        description: ''
      },
      saving: false,
      loading: false,
      errorMessage: ''
    }
  },
  computed: {
    isEditing() {
      return !!this.$route.params.id
    }
  },
  created() {
    if (this.isEditing) {
      this.loadBook()
    }
  },
  methods: {
    async loadBook() {
      this.loading = true

      try {
        const book = await getBook(this.$route.params.id)
        this.form.title = book.title
        this.form.author = book.author
        this.form.year = book.year
        this.form.description = book.description
      } catch (err) {
        this.errorMessage = 'Não foi possível carregar o livro'
      } finally {
        this.loading = false
      }
    },
    async handleSubmit() {
      this.errorMessage = ''
      this.saving = true

      try {
        if (this.isEditing) {
          await updateBook(this.$route.params.id, this.form)
        } else {
          await createBook(this.form)
        }
        this.$router.push('/books')
      } catch (err) {
        this.errorMessage = err.response?.data?.message || 'Não foi possível salvar o livro'
      } finally {
        this.saving = false
      }
    }
  }
}
</script>

<style scoped>
h1 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

textarea {
  resize: vertical;
}

.form-actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
}
</style>
