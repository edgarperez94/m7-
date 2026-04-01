<template>
  <v-container class="py-8">
    <v-btn class="mb-4" variant="text" to="/">
      ← Volver
    </v-btn>

    <LoadingState v-if="loading" />
    <ErrorState v-else-if="error" :message="error" />

    <v-row v-else-if="product" class="ga-0">
      <v-col cols="12" md="5">
        <v-card class="pa-4 h-100">
          <v-img
            :src="mainImage"
            height="320"
            cover
            class="rounded"
          />
        </v-card>
      </v-col>

      <v-col cols="12" md="7">
        <v-card class="pa-6 h-100">
          <h1 class="text-h4 font-weight-bold mb-4">
            {{ product.title }}
          </h1>

          <p class="mb-2">
            <strong>Categoría:</strong> {{ product.category }}
          </p>

          <p class="mb-2">
            <strong>Marca:</strong> {{ product.brand || 'No disponible' }}
          </p>

          <p class="mb-2">
            <strong>Precio:</strong> ${{ product.price }}
          </p>

          <p class="mb-2 d-flex align-center ga-2">
            <strong>Valoración:</strong>
            <v-rating
              :model-value="product.rating"
              density="compact"
              half-increments
              readonly
              color="amber"
            />
            <span class="text-body-2 text-medium-emphasis">{{ product.rating }}/5</span>
          </p>

          <p class="mb-4">
            <strong>Stock:</strong>
            <v-chip
              :color="product.stock > 0 ? 'success' : 'error'"
              size="small"
              class="ml-1"
            >
              {{ product.stock > 0 ? `${product.stock} unidades` : 'Sin stock' }}
            </v-chip>
          </p>

          <p class="text-body-1 mb-6">
            {{ product.description }}
          </p>

          <v-btn color="primary" @click="toggleFavorite">
            {{ isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos' }}
          </v-btn>
        </v-card>
      </v-col>
    </v-row>

    <EmptyState v-else />
  </v-container>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'
import LoadingState from '@/components/LoadingState.vue'
import ErrorState from '@/components/ErrorState.vue'
import EmptyState from '@/components/EmptyState.vue'

const route = useRoute()
const store = useStore()

const productId = computed(() => Number(route.params.id))
const loading = computed(() => store.state.products.loading)
const error = computed(() => store.state.products.error)

const product = computed(() =>
  store.state.products.items.find(item => item.id === productId.value)
)

const mainImage = computed(() => {
  if (!product.value) return ''
  return product.value.thumbnail || (product.value.images && product.value.images[0]) || ''
})

const isFavorite = computed(() =>
  store.state.favorites.items.includes(productId.value)
)

const toggleFavorite = () => {
  store.commit('favorites/TOGGLE_FAVORITE', productId.value)
}

onMounted(() => {
  const found = store.state.products.items.find(p => p.id === productId.value)
  if (!found) {
    store.dispatch('products/fetchProductById', productId.value)
  }
})
</script>