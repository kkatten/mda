<template>
  <div class="onboarding">

    <div class="content-wrapper">
      <div class="slider-area">

        <div class="slide">
          <div class="icon-circle" :style="{ backgroundColor: slideColors[currentSlideIndex] + '20' }">
            <component 
              :is="slidesData[currentSlideIndex].icon" 
              class="icon-pic"
              :style="{ color: slideColors[currentSlideIndex] }"
            />
          </div>
          
          <h1 class="big-text">{{ slidesData[currentSlideIndex].title }}</h1>
          <p class="small-text">{{ slidesData[currentSlideIndex].description }}</p>
        </div>

        <div class="dots">
          <div 
            v-for="(dot, index) in slidesData" 
            :key="index"
            class="dot"
            :class="{ 'dot-active': index == currentSlideIndex }"
          ></div>
        </div>

        <div class="buttons-row">
          <button
            v-if="currentSlideIndex > 0"
            v-on:click="prevSlide"
            class="btn btn-back"
          >
            ←
          </button>
          
          <button
            v-on:click="nextOrFinish"
            class="btn btn-next"
          >
            {{ currentSlideIndex == slidesData.length - 1 ? 'Начать' : 'Вперед' }}
            <span v-if="currentSlideIndex < slidesData.length - 1">→</span>
          </button>
        </div>

        <!-- вход если есть аккаунт -->
        <button
          v-on:click="loginClick"
          class="btn-login"
        >
          Уже есть аккаунт? Нажмите здесь
        </button>

      </div>
    </div>

    <!-- футер -->
    <div class="bottom-part">
      <h2 class="app-title">Здравник</h2>
      <p class="app-subtitle">Приложение про здоровье</p>
    </div>

  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { Heart, TrendingUp, Award } from 'lucide-vue-next'

export default {
  name: 'OnboardingScreen',
  props: {
    onComplete: Function,
    onLogin: Function
  },
  setup(props) {
    const currentSlideIndex = ref(0)
    
    const slidesData = [
      {
        icon: Heart,
        title: "Забота о здоровье",
        description: "Следим за здоровьем каждый день"
      },
      {
        icon: TrendingUp,
        title: "Смотрим прогресс",
        description: "Записываем вес и другие параметры"
      },
      {
        icon: Award,
        title: "Достигаем цели",
        description: "Тренировки дома для всех"
      }
    ]

    const slideColors = ["#FF3B5C", "#2E5BFF", "#00C48C"]

    function nextSlide() {
      if (currentSlideIndex.value < slidesData.length - 1) {
        currentSlideIndex.value = currentSlideIndex.value + 1
      }
    }

    function prevSlide() {
      if (currentSlideIndex.value > 0) {
        currentSlideIndex.value = currentSlideIndex.value - 1
      }
    }

    function nextOrFinish() {
      if (currentSlideIndex.value == slidesData.length - 1) {
        if (props.onComplete) {
          props.onComplete()
        }
      } else {
        nextSlide()
      }
    }

    function loginClick() {
      if (props.onLogin) {
        props.onLogin()
      }
    }

    return {
      currentSlideIndex,
      slidesData,
      slideColors,
      nextSlide,
      prevSlide,
      nextOrFinish,
      loginClick
    }
  }
}
</script>

<style scoped>
.onboarding {
  height: 100vh;
  background: white;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.slider-area {
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.slide {
  margin-bottom: 30px;
}

.icon-circle {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.icon-pic {
  width: 50px;
  height: 50px;
}

.big-text {
  font-size: 28px;
  color: #333;
  margin-bottom: 10px;
}

.small-text {
  font-size: 18px;
  color: #666;
}

.dots {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 30px 0;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background: #ddd;
}

.dot-active {
  width: 30px;
  background: #2E5BFF;
}

.buttons-row {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.btn {
  padding: 15px 25px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  flex: 1;
}

.btn-back {
  background: white;
  border: 1px solid #ccc;
  color: #333;
}

.btn-next {
  background: #2E5BFF;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.btn-login {
  width: 100%;
  background: none;
  border: none;
  color: #666;
  padding: 12px;
  cursor: pointer;
  font-size: 16px;
}

.bottom-part {
  padding: 30px;
  text-align: center;
  border-top: 1px solid #eee;
}

.app-title {
  color: #2E5BFF;
  font-size: 24px;
  margin-bottom: 5px;
}

.app-subtitle {
  color: #666;
  font-size: 14px;
}
</style>