import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import AOS from 'aos';
import 'aos/dist/aos.css';
import App from './App.vue';
import HomeView from './views/HomeView.vue';
import EditorView from './views/EditorView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/editor', component: EditorView },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0 };
  },
});

router.afterEach(() => {
  setTimeout(() => {
    AOS.refresh();
  }, 120);
});

const app = createApp(App).use(router);
app.mount('#app');

AOS.init({
  duration: 850,
  easing: 'ease-out-cubic',
  once: false,
  offset: 50,
});
