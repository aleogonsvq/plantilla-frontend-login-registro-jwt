<script setup>
import { useRouter } from 'vue-router';
import BaseButton from './components/UI/BaseButton.vue';

const router = useRouter();

const cerrarSesion = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  router.push('/');
};
</script>

<template>
  <div class="app-container">
    <nav>
      <router-link to="/">Login</router-link> | 
      <router-link to="/registro">Registro</router-link> |
      <router-link to="/perfil">Mi Perfil</router-link> |
      <router-link to="/admin">Admin</router-link> 
      <BaseButton @click="cerrarSesion" style="width: auto; margin-left: 20px; background-color: #e74c3c;">
        Cerrar Sesión
      </BaseButton>
    </nav>
    <router-view></router-view> 
  </div>
</template>

<style>
/* Mantén los estilos que ya tenías en App.vue */
body { font-family: Arial, sans-serif; background-color: #f4f4f9; margin: 0; padding: 2rem; }
nav { text-align: center; margin-bottom: 2rem; }
nav a { text-decoration: none; color: #42b883; font-weight: bold; margin: 0 10px; }
nav a.router-link-exact-active { color: #2c3e50; }
</style>