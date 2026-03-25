import { createApp } from 'vue';
import App from './App.vue';
import './style.css';
import router from './router';


const app = createApp(App);

app.use(router); // Le decimos a Vue que use nuestro sistema de rutas
app.mount('#app');