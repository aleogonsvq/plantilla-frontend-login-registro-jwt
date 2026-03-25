<script setup>
// Definimos las propiedades que puede recibir este input
defineProps({
  label: String,
  type: {
    type: String,
    default: 'text'
  },
  placeholder: String,
  required: Boolean
});

// defineModel gestiona automáticamente el v-model que le pasemos desde el padre
const model = defineModel();
</script>

<template>
  <div class="input-wrapper">
    <label v-if="label">{{ label }}</label>
    <input 
      :type="type" 
      :placeholder="placeholder" 
      :required="required"
      v-model="model" 
    />
  </div>
</template>

<style scoped>
.input-wrapper {
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;
}
label {
  margin-bottom: 0.5rem;
  font-weight: bold;
  font-size: 0.9rem;
  color: #333;
}
input {
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;
}
input:focus {
  outline: none;
  border-color: #42b883; /* Verde característico de Vue */
}
</style>