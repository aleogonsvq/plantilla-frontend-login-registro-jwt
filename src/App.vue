<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

const cerrarSesion = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  router.push('/');
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-4 sm:p-8">
    <nav class="max-w-4xl mx-auto flex flex-wrap justify-center items-center gap-4 mb-8 p-4 bg-white shadow-sm rounded-lg">
      <router-link to="/" class="text-emerald-600 font-bold hover:text-emerald-800 transition-colors">Login</router-link>
      <span class="text-gray-300">|</span>
      <router-link to="/registro" class="text-emerald-600 font-bold hover:text-emerald-800 transition-colors">Registro</router-link>
      <span class="text-gray-300">|</span>
      <router-link to="/perfil" class="text-emerald-600 font-bold hover:text-emerald-800 transition-colors">Mi Perfil</router-link>
      <span class="text-gray-300">|</span>
      <router-link to="/admin" class="text-emerald-600 font-bold hover:text-emerald-800 transition-colors">Admin</router-link> 
      
      <button @click="cerrarSesion" class="ml-auto px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm font-bold">
        Cerrar Sesión
      </button>
    </nav>
    
    <router-view></router-view> 
  </div>
</template>

