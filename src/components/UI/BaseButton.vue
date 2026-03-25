<script setup>
defineProps({
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false }
});
</script>

<template>
  <button 
    :type="type" 
    :disabled="disabled" 
    class="w-full py-3 px-4 bg-emerald-500 text-white font-bold rounded-md hover:bg-emerald-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
  >
    <slot></slot>
  </button>
</template>