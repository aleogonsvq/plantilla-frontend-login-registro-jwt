<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import BaseCard from '../components/UI/BaseCard.vue';

const router = useRouter();
const usuario = ref(null);

onMounted(() => {
  // Al cargar la página, buscamos el usuario en localStorage
  const userString = localStorage.getItem('user');
  if (!userString) {
    alert('Debes iniciar sesión primero');
    router.push('/');
    return;
  }
  usuario.value = JSON.parse(userString);
});
</script>

<template>
  <BaseCard style="max-width: 600px;">
    <h2 style="text-align: center;">Mis Datos</h2>
    
    <table v-if="usuario" class="info-table">
      <tbody>
        <tr><th>ID</th><td>{{ usuario.id }}</td></tr>
        <tr><th>Usuario</th><td>{{ usuario.usuario }}</td></tr>
        <tr><th>Email</th><td>{{ usuario.email }}</td></tr>
        <tr><th>Rol</th><td>
          <span class="badge">{{ usuario.rol }}</span>
        </td></tr>
      </tbody>
    </table>
  </BaseCard>
</template>

<style scoped>
.info-table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
.info-table th { text-align: left; padding: 10px; background-color: #f8f9fa; border-bottom: 1px solid #ddd; width: 30%; }
.info-table td { padding: 10px; border-bottom: 1px solid #ddd; }
.badge { background-color: #42b883; color: white; padding: 4px 8px; border-radius: 12px; font-size: 0.8rem; }
</style>