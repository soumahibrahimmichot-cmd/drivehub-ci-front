import { createPinia } from 'pinia'
import { createApp } from 'vue'
import { MotionPlugin } from '@vueuse/motion'
import { createHead } from '@unhead/vue/client'
import './style.css'
import App from './App.vue'
import router from './router'
import i18n from './i18n'

document.documentElement.setAttribute('lang', i18n.global.locale.value)

createApp(App).use(createPinia()).use(router).use(i18n).use(MotionPlugin).use(createHead()).mount('#app')
