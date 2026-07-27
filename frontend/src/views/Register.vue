<template>
  <div class="auth-page">
    <form class="card auth-form" @submit.prevent="handleSubmit">
      <h1>Criar conta</h1>

      <div class="form-group">
        <label for="name">Nome</label>
        <input id="name" v-model="form.name" type="text" required autocomplete="name" />
      </div>

      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" v-model="form.email" type="email" required autocomplete="email" />
      </div>

      <div class="form-group">
        <label for="password">Senha</label>
        <input id="password" v-model="form.password" type="password" required minlength="8" autocomplete="new-password" />
        <span class="hint">Mínimo 8 caracteres, com letras e números</span>
      </div>

      <div class="form-group">
        <label for="confirmPassword">Confirmar senha</label>
        <input id="confirmPassword" v-model="form.confirmPassword" type="password" required minlength="8" autocomplete="new-password" />
      </div>

      <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

      <button class="btn" type="submit" :disabled="loading">
        {{ loading ? 'Criando...' : 'Criar conta' }}
      </button>

      <p class="switch-link">
        Já tem conta? <router-link to="/login">Entrar</router-link>
      </p>
    </form>
  </div>
</template>

<script>
import { register } from '@/services/auth'

export default {
  name: 'RegisterView',
  data() {
    return {
      form: {
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      },
      loading: false,
      errorMessage: ''
    }
  },
  methods: {
    async handleSubmit() {
      this.errorMessage = ''

      if (this.form.password !== this.form.confirmPassword) {
        this.errorMessage = 'As senhas não coincidem'
        return
      }

      if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(this.form.password)) {
        this.errorMessage = 'A senha deve conter ao menos uma letra e um número'
        return
      }

      this.loading = true

      try {
        await register(this.form.name, this.form.email, this.form.password)
        this.$router.push('/books')
      } catch (err) {
        this.errorMessage = err.response?.data?.message || 'Não foi possível criar a conta'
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

.hint {
  font-size: 0.8rem;
  color: #7f8c8d;
  font-weight: 400;
}
</style>
