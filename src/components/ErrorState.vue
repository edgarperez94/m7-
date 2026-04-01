<template>
  <v-alert type="error" variant="tonal">
    {{ message }}
  </v-alert>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'Ocurrió un error.'
  }
})
</script>