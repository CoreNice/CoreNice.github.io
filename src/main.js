import { createApp } from 'vue'
import './assets/main.css'
import App from './App.vue'

const app = createApp(App)

app.directive('reveal', {
  mounted(element) {
    element.classList.add('reveal-pending')
    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible')
          observer.unobserve(element)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    )

    observer.observe(element)
    element._revealObserver = observer
  },
  unmounted(element) {
    element._revealObserver?.disconnect()
  },
})

app.mount('#app')
