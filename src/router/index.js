import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '../views/LoginView.vue';
import RegisterView from '../views/RegisterView.vue';
import ProfileView from '../views/ProfileView.vue'; // Nueva
import AdminView from '../views/AdminView.vue';     // Nueva

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'login', component: LoginView },
    { path: '/registro', name: 'registro', component: RegisterView },
    { path: '/perfil', name: 'perfil', component: ProfileView },
    { path: '/admin', name: 'admin', component: AdminView }
  ]
});

export default router;