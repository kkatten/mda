<template>
  <div class="register-screen">
    <div class="container">
      <div class="card">
        <button @click="$emit('back')" class="btn btn-ghost mb-6">←</button>
        
        <h1 class="mb-2">Регистрация</h1>
        <p class="text-muted mb-6">Создайте аккаунт, чтобы начать свой путь к здоровью</p>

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
              placeholder="Минимум 6 символов"
              class="form-input"
              :class="{ error: errors.password }"
            >
            <p v-if="errors.password" class="text-error">{{ errors.password }}</p>
          </div>

          <div class="input-group">
            <label class="form-label">Подтвердите пароль</label>
            <input 
              type="password" 
              v-model="confirmPassword" 
              placeholder="Повторите пароль"
              class="form-input"
              :class="{ error: errors.confirmPassword }"
            >
            <p v-if="errors.confirmPassword" class="text-error">{{ errors.confirmPassword }}</p>
          </div>

          <button type="submit" class="btn btn-primary w-100">Зарегистрироваться</button>
        </form>

        <p class="text-center text-muted mt-6">
          Уже есть аккаунт? 
          <button @click="$emit('goToLogin')" class="btn btn-link">Войти</button>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const errors = ref({})

const handleSubmit = (e) => {
  e.preventDefault()
  errors.value = {}

  if (!email.value) {
    errors.value.email = "Введите email"
  } else if (!/\S+@\S+\.\S+/.test(email.value)) {
    errors.value.email = "Некорректный email"
  }

  if (!password.value) {
    errors.value.password = "Введите пароль"
  } else if (password.value.length < 6) {
    errors.value.password = "Пароль должен содержать минимум 6 символов"
  }

  if (password.value !== confirmPassword.value) {
    errors.value.confirmPassword = "Пароли не совпадают"
  }

  if (Object.keys(errors.value).length === 0) {
    console.log('Регистрация успешна:')
    emit('register', email.value, password.value)
  }
}

const emit = defineEmits(['register', 'back'])
</script>

