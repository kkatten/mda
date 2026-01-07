<template>
  <div class="login-screen">
    <div class="container">
      <div class="card">
        <button @click="$emit('back')" class="btn btn-ghost mb-6">←</button>
        
        <h1 class="mb-2">Вход в аккаунт</h1>
        <p class="text-muted mb-6">Войдите, чтобы продолжить заботу о здоровье</p>

        <form @submit="handleSubmit" class="form">
          <div class="input-group">
            <label class="form-label">Email</label>
            <input 
              type="email" 
              v-model="email" 
              placeholder="example@email.com"
              class="form-input"
              :class="{ error: errors.email }"
            >
            <p v-if="errors.email" class="text-error">{{ errors.email }}</p>
          </div>

          <div class="input-group">
            <label class="form-label">Пароль</label>
            <input 
              type="password" 
              v-model="password" 
              placeholder="Введите ваш пароль"
              class="form-input"
              :class="{ error: errors.password }"
            >
            <p v-if="errors.password" class="text-error">{{ errors.password }}</p>
          </div>

          <button type="submit" class="btn btn-primary w-100">Войти</button>
        </form>

        <p class="text-center text-muted mt-6">
          Нет аккаунта? 
          <button @click="$emit('goToRegister')" class="btn btn-link">Зарегистрироваться</button>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const errors = ref({})

const handleSubmit = (e) => {
  e.preventDefault()
  errors.value = {}

  if (!email.value) {
    errors.value.email = "Введите email"
  }

  if (!password.value) {
    errors.value.password = "Введите пароль"
  }

  if (Object.keys(errors.value).length === 0) {
    console.log('Вход выполнен')
    emit('login', email.value, password.value)
  }
}

const emit = defineEmits(['login', 'back', 'goToRegister'])
</script>