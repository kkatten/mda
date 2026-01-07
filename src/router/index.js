import { createRouter, createWebHistory } from 'vue-router'

// Импорты компонентов
const OnboardingScreen = () => import('../components/OnboardingScreen.vue')
const RegisterScreen = () => import('../components/RegisterScreen.vue')

const routes = [
  {
    path: '/',
    name: 'Onboarding',
    component: OnboardingScreen
  },
  {
    path: '/register',
    name: 'Register', 
    component: RegisterScreen
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router