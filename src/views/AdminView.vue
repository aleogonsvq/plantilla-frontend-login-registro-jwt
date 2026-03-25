<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import BaseCard from '../components/UI/BaseCard.vue';
import BaseButton from '../components/UI/BaseButton.vue';
import BaseInput from '../components/UI/BaseInput.vue';

const router = useRouter();
const usuarios = ref([]);
const mensajeError = ref('');

// Estado para el formulario de edición
const usuarioEditando = ref(null);

// Función para obtener todos los usuarios (GET)
const cargarUsuarios = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    router.push('/');
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/api/users', {
      headers: {
        'Authorization': `Bearer ${token}` // ¡Aquí pasamos el JWT!
      }
    });

    if (!response.ok) throw new Error('No tienes permisos o el token expiró');
    usuarios.value = await response.json();
  } catch (error) {
    mensajeError.value = error.message;
  }
};

// Función para eliminar usuario (DELETE)
const eliminarUsuario = async (id) => {
  if (!confirm('¿Estás seguro de eliminar este usuario?')) return;

  const token = localStorage.getItem('token');
  try {
    const response = await fetch(`http://localhost:3000/api/users/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error);
    }
    
    // Recargamos la lista tras borrar
    cargarUsuarios();
  } catch (error) {
    alert(error.message);
  }
};

// Preparar usuario para editar
const editarUsuario = (user) => {
  // Hacemos una copia para no modificar la tabla en tiempo real hasta guardar
  usuarioEditando.value = { ...user }; 
};

// Función para guardar cambios (PUT)
const guardarEdicion = async () => {
  const token = localStorage.getItem('token');
  try {
    const response = await fetch(`http://localhost:3000/api/users/${usuarioEditando.value.id}`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(usuarioEditando.value)
    });

    if (!response.ok) throw new Error('Error al actualizar');
    
    usuarioEditando.value = null; // Cerramos el formulario
    cargarUsuarios(); // Recargamos la tabla
    alert('Usuario actualizado con éxito');
  } catch (error) {
    alert(error.message);
  }
};

onMounted(() => {
  cargarUsuarios();
});
</script>

<template>
  <div class="admin-container">
    <h2 style="text-align: center;">Panel de Superadministrador</h2>
    <p v-if="mensajeError" class="error">{{ mensajeError }}</p>

    <BaseCard style="max-width: 900px; overflow-x: auto;">
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in usuarios" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.usuario }}</td>
            <td>{{ user.nombre }} {{ user.apellidos }}</td>
            <td>{{ user.email }}</td>
            <td><strong>{{ user.rol }}</strong></td>
            <td>
              <button class="btn-edit" @click="editarUsuario(user)">Editar</button>
              <button class="btn-delete" @click="eliminarUsuario(user.id)">Borrar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </BaseCard>

    <BaseCard v-if="usuarioEditando" style="max-width: 500px; margin-top: 2rem;">
      <h3>Editando a: {{ usuarioEditando.usuario }}</h3>
      <form @submit.prevent="guardarEdicion">
        <BaseInput label="Nombre" v-model="usuarioEditando.nombre" required />
        <BaseInput label="Apellidos" v-model="usuarioEditando.apellidos" required />
        <BaseInput label="Email" type="email" v-model="usuarioEditando.email" required />
        <BaseInput label="Rol (user/superadmin)" v-model="usuarioEditando.rol" required />
        
        <div style="display: flex; gap: 10px;">
          <BaseButton type="submit">Guardar Cambios</BaseButton>
          <BaseButton type="button" @click="usuarioEditando = null" style="background-color: gray;">Cancelar</BaseButton>
        </div>
      </form>
    </BaseCard>
  </div>
</template>

<style scoped>
.error { color: red; text-align: center; font-weight: bold; }
.data-table { width: 100%; border-collapse: collapse; }
.data-table th, .data-table td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
.data-table th { background-color: #2c3e50; color: white; }
.btn-edit { background-color: #f39c12; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px; margin-right: 5px; }
.btn-delete { background-color: #e74c3c; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px; }
</style>