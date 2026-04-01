<template>
  <v-card class="pa-4">
    <h3 class="text-h6 mb-4">Filtros</h3>

    <v-select
      label="Categoría"
      :items="categories"
      v-model="selectedCategory"
      class="mb-4"
    />

    <v-text-field
      label="Buscar producto"
      v-model="searchText"
      clearable
    />

    <v-divider class="my-4" />

    <p class="text-body-2 mb-1">
      <strong>Total productos:</strong> {{ totalProducts }}
    </p>
    <p class="text-body-2 mb-0">
      <strong>Mostrando:</strong> {{ filteredCount }}
    </p>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const categories = computed(() => store.getters['products/categories'])
const totalProducts = computed(() => store.state.products.items.length)
const filteredCount = computed(() => store.getters.filteredProducts.length)

const selectedCategory = computed({
  get: () => store.state.filters.category,
  set: (value) => store.commit('filters/SET_CATEGORY', value)
})

const searchText = computed({
  get: () => store.state.filters.search,
  set: (value) => store.commit('filters/SET_SEARCH', value)
})
</script>