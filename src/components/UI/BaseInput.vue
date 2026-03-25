<script setup>
defineProps({
  label: String,
  type: { type: String, default: 'text' },
  placeholder: String,
  required: Boolean
});
const model = defineModel();
</script>

<template>
  <div class="flex flex-col mb-4">
    <label v-if="label" class="mb-2 font-bold text-sm text-gray-700">
      {{ label }}
    </label>
    <input 
      :type="type" 
      :placeholder="placeholder" 
      :required="required"
      v-model="model" 
      class="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
    />
  </div>
</template>