<template>
  <v-container class="py-8">
    <v-row class="mb-4">
      <v-col cols="12">
        <h1 class="text-h4 font-weight-bold">Mis favoritos</h1>
      </v-col>
    </v-row>

    <EmptyState v-if="favoriteProducts.length === 0" />

    <v-row v-else>
      <v-col
        v-for="product in favoriteProducts"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
      >
        <ProductCard :product="product" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import ProductCard from '@/components/ProductCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const store = useStore()
const favoriteProducts = computed(() => store.getters.favoriteProducts)

onMounted(() => {
  if (!store.state.products.items.length) {
    store.dispatch('products/fetchProducts')
  }
})
</script>