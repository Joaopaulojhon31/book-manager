<template>
  <div id="app">
    <header v-if="loggedIn" class="app-header">
      <router-link to="/books" class="brand">Book Manager</router-link>
      <div class="user-info">
        <span v-if="user">{{ user.name }}</span>
        <button class="btn-link" @click="handleLogout">Sair</button>
      </div>
    </header>
    <main class="app-content">
      <router-view />
    </main>
  </div>
</template>

<script>
import { isAuthenticated, getUser, logout } from '@/services/auth'

export default {
  name: 'App',
  data() {
    return {
      user: getUser(),
      loggedIn: isAuthenticated()
    }
  },
  watch: {
    $route() {
      this.user = getUser()
      this.loggedIn = isAuthenticated()
    }
  },
  methods: {
    handleLogout() {
      logout()
      this.loggedIn = false
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #2c3e50;
  color: #fff;
}

.brand {
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.btn-link {
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  text-decoration: underline;
  font-size: 0.9rem;
}

.app-content {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1rem;
}
</style>
