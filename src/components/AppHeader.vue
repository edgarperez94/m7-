<template>
  <v-app-bar elevation="1" color="white">
    <v-container class="d-flex align-center justify-space-between">
      <div>
        <h2 class="text-h5 font-weight-bold">Vue Product Showcase</h2>
        <p class="text-caption text-medium-emphasis mb-0">
          Catálogo SPA con Vue, Vuex y Axios
        </p>
      </div>

      <div class="d-flex ga-2">
        <v-btn variant="text" to="/">Inicio</v-btn>
        <v-btn variant="text" to="/favorites">Favoritos</v-btn>
      </div>
    </v-container>
  </v-app-bar>
</template>

<script setup>
</script>