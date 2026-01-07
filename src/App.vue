<template>
  <div id="app">
    <OnboardingScreen 
      v-if="currentScreen === 'onboarding'"
      @complete="goToRegister"
      @login="goToLogin"
    />
    
    <RegisterScreen 
      v-else-if="currentScreen === 'register'"
      @register="handleRegister"
      @back="goToOnboarding"
      @goToLogin="goToLogin"  
    />
    
    <LoginScreen 
      v-else-if="currentScreen === 'login'"
      @login="handleLogin"
      @back="goToOnboarding"
      @goToRegister="goToRegister"
    />
    <ProfileScreen 
      v-else-if="currentScreen === 'profile'"
      :email="currentEmail"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import OnboardingScreen from './components/OnboardingScreen.vue'
import RegisterScreen from './components/RegisterScreen.vue'
import LoginScreen from './components/LoginScreen.vue'
import ProfileScreen from './components/ProfileScreen.vue'

const currentScreen = ref('onboarding')
const currentEmailEmail = ref('') // переменная для хранения почты 

const goToRegister = () => {
  currentScreen.value = 'register'
}

const goToLogin = () => {
  currentScreen.value = 'login'
}

const goToOnboarding = () => {
  currentScreen.value = 'onboarding'
}

const goToProfil = (email) => {
  userEmail.value = email //сохраняем почту
  currentScreen.value = 'profil' 
}


// регистрация

const handleRegister = (email, password) => {
  console.log('работает ли?')
  currentScreen.value = 'profile' //пока смотрим меняется ли экран
  alert('тестимся(((') 
  

}

// вход

const handleLogin = (email, password) => {
  console.log('работает ли?')
  currentScreen.value = 'profile' //пока смотрим меняется ли экран
  alert('тестимся(((') 
}

// профиль после регистрации/входа 



</script>

<style>
#app {
  width: 100vw;
  min-height: 100vh;
  background: #f8fafc;
}
</style>