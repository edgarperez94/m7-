<template>
  <div>
    <LoadingState v-if="loading" />
    <ErrorState v-else-if="error" :message="error" />
    <EmptyState v-else-if="products.length === 0" />
    
    <v-row v-else>
      <v-col
        v-for="product in products"
        :key="product.id"
        cols="12"
        sm="6"
        md="6"
        lg="4"
        xl="3"
      >
        <ProductCard :product="product" />
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import ProductCard from './ProductCard.vue'
import LoadingState from './LoadingState.vue'
import ErrorState from './ErrorState.vue'
import EmptyState from './EmptyState.vue'

const store = useStore()

const products = computed(() => store.getters.filteredProducts)
const loading = computed(() => store.state.products.loading)
const error = computed(() => store.state.products.error)

onMounted(() => {
  if (!store.state.products.items.length) {
    store.dispatch('products/fetchProducts')
  }
})
</script>