<script setup>
defineProps({
  type: {
    type: String,
    default: 'button' // Puede ser 'button', 'submit' o 'reset'
  },
  disabled: {
    type: Boolean,
    default: false
  }
});
</script>

<template>
  <button :type="type" :disabled="disabled" class="base-button">
    <slot></slot>
  </button>
</template>

<style scoped>
.base-button {
  width: 100%;
  padding: 0.75rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;
}
.base-button:hover:not(:disabled) {
  background-color: #33a06f;
}
.base-button:disabled {
  background-color: #a0a0a0;
  cursor: not-allowed;
  opacity: 0.7;
}
</style>