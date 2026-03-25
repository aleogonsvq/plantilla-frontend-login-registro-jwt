<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import BaseCard from '../components/UI/BaseCard.vue';
import BaseInput from '../components/UI/BaseInput.vue';
import BaseButton from '../components/UI/BaseButton.vue';

const router = useRouter();

const email = ref('');
const password = ref('');
const mensajeError = ref('');

const iniciarSesion = async () => {
  mensajeError.value = '';

  try {
    const response = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Error al iniciar sesión');
    }

    // ¡ÉXITO! Guardamos el token y los datos del usuario en localStorage
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    if (data.user.rol === 'superadmin') {
      router.push('/admin'); // Redirige al panel de control si es admin
    } else {
      router.push('/perfil'); // Redirige al perfil si es usuario normal
    }

    alert(`¡Bienvenido ${data.user.usuario}!`);
    
    // Si es superadmin, lo mandaremos a la vista de administración (que crearemos luego)
    if (data.user.rol === 'superadmin') {
      // router.push('/admin'); (Descomentaremos esto en el siguiente paso)
      alert('Eres el superadministrador.');
    }

  } catch (error) {
    mensajeError.value = error.message;
  }
};
</script>

<template>
  <BaseCard>
    <h2 style="text-align: center;">Iniciar Sesión</h2>
    
    <form @submit.prevent="iniciarSesion">
      <BaseInput 
        label="Correo Electrónico" 
        type="email" 
        v-model="email" 
        placeholder="ejemplo@correo.com"
        required 
      />
      <BaseInput 
        label="Contraseña" 
        type="password" 
        v-model="password" 
        placeholder="••••••••"
        required 
      />

      <p v-if="mensajeError" class="error">{{ mensajeError }}</p>

      <BaseButton type="submit">Entrar</BaseButton>
    </form>
  </BaseCard>
</template>

<style scoped>
.error { color: red; text-align: center; font-size: 0.9rem; }
</style>