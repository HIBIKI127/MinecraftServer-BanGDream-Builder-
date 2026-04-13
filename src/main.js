import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Home from './views/Home.vue'
import Gallery from './views/Gallery.vue'
import Map from './views/Map.vue'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/gallery', component: Gallery },
    { path: '/map', component: Map }
  ]
})

createApp(App).use(router).mount('#app')