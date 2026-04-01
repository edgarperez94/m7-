<template>
  <v-app>
    <AppHeader />
    <v-main class="main-background">
      <router-view />
    </v-main>
    <AppFooter />
  </v-app>
</template>

<script setup>
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
</script>

<style scoped>
.main-background {
  min-height: 100vh;
  background: #f6f8fb;
}
</style>