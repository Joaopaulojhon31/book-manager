<template>
  <div class="auth-page">
    <form class="card auth-form" @submit.prevent="handleSubmit">
      <h1>Entrar</h1>

      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" v-model="form.email" type="email" required autocomplete="email" />
      </div>

      <div class="form-group">
        <label for="password">Senha</label>
        <input id="password" v-model="form.password" type="password" required autocomplete="current-password" />
      </div>

      <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

      <button class="btn" type="submit" :disabled="loading">
        {{ loading ? 'Entrando...' : 'Entrar' }}
      </button>

      <p class="switch-link">
        Não tem conta? <router-link to="/register">Criar conta</router-link>
      </p>
    </form>
  </div>
</template>

<script>
import { login } from '@/services/auth'

export default {
  name: 'LoginView',
  data() {
    return {
      form: {
        email: '',
        password: ''
      },
      loading: false,
      errorMessage: ''
    }
  },
  methods: {
    async handleSubmit() {
      this.errorMessage = ''
      this.loading = true

      try {
        await login(this.form.email, this.form.password)
        const redirect = this.$route.query.redirect || '/books'
        this.$router.push(redirect)
      } catch (err) {
        this.errorMessage = err.response?.data?.message || 'Não foi possível fazer login'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  padding-top: 3rem;
}

.auth-form {
  width: 100%;
  max-width: 360px;
}

.auth-form h1 {
  font-size: 1.4rem;
  margin-bottom: 1.5rem;
}

.auth-form button {
  width: 100%;
  margin-top: 0.5rem;
}

.switch-link {
  margin-top: 1rem;
  font-size: 0.9rem;
  text-align: center;
}
</style>
