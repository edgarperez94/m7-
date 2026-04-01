<template>
  <v-container class="py-8">
    <v-row class="mb-6">
      <v-col cols="12">
        <v-card class="pa-6">
          <h1 class="text-h4 font-weight-bold mb-2">Catálogo de productos</h1>
          <p class="text-body-1 text-medium-emphasis mb-0">
            Explora productos, filtra por categoría y guarda tus favoritos.
          </p>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="3">
        <FilterPanel />
      </v-col>

      <v-col cols="12" md="9">
        <ProductGrid />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import FilterPanel from '@/components/FilterPanel.vue'
import ProductGrid from '@/components/ProductGrid.vue'
</script>