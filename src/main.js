import { createApp } from 'vue';
import AOS from 'aos';
import 'aos/dist/aos.css';
import App from '@/App.vue';
import router from '@/router/index.js';
import '@/styles/main.css';

createApp(App).use(router).mount('#app');

AOS.init({ duration: 600, easing: 'ease-out-cubic', once: true, offset: 40 });

addEventListener('load', () => AOS.refresh());
