<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import BaseCard from '../components/UI/BaseCard.vue';
import BaseInput from '../components/UI/BaseInput.vue';
import BaseButton from '../components/UI/BaseButton.vue';

const router = useRouter();

// Estado del formulario
const formData = ref({
  nombre: '',
  apellidos: '',
  usuario: '',
  email: '',
  telefono: '',
  direccion: '',
  password: ''
});

const mensajeError = ref('');

const registrarUsuario = async () => {
  mensajeError.value = '';
  
  try {
    const response = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData.value)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Error al registrar');
    }

    alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
    router.push('/'); // Redirigimos al login

  } catch (error) {
    mensajeError.value = error.message;
  }
};
</script>

<template>
  <BaseCard style="max-width: 500px;">
    <h2 style="text-align: center;">Crear Cuenta</h2>
    
    <form @submit.prevent="registrarUsuario">
      <BaseInput label="Nombre" v-model="formData.nombre" required />
      <BaseInput label="Apellidos" v-model="formData.apellidos" required />
      <BaseInput label="Usuario" v-model="formData.usuario" required />
      <BaseInput label="Email" type="email" v-model="formData.email" required />
      <BaseInput label="Teléfono" v-model="formData.telefono" />
      <BaseInput label="Dirección" v-model="formData.direccion" />
      <BaseInput label="Contraseña" type="password" v-model="formData.password" required />

      <p v-if="mensajeError" class="error">{{ mensajeError }}</p>

      <BaseButton type="submit">Registrarse</BaseButton>
    </form>
  </BaseCard>
</template>

<style scoped>
.error { color: red; text-align: center; font-size: 0.9rem; }
</style>