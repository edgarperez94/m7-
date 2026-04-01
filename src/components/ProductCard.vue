<template>
  <v-card class="h-100 d-flex flex-column">
    <v-img :src="product.thumbnail" height="220" cover class="bg-white" />

    <v-card-title class="text-subtitle-1 font-weight-bold">
      {{ product.title }}
    </v-card-title>

    <v-card-text class="flex-grow-1">
      <p class="mb-2">
        <strong>Categoría:</strong> {{ product.category }}
      </p>

      <p class="mb-2">
        <strong>Precio:</strong> ${{ product.price }}
      </p>

      <p class="mb-1">
        <v-rating
          :model-value="product.rating"
          density="compact"
          half-increments
          readonly
          color="amber"
          size="small"
        />
        <span class="text-caption text-medium-emphasis">{{ product.rating }}/5</span>
      </p>

      <p class="text-body-2">
        {{ shortDescription }}
      </p>
    </v-card-text>

    <v-card-actions class="d-flex justify-space-between">
      <v-btn color="primary" variant="flat" @click="goToDetail">
        Ver detalle
      </v-btn>

      <v-btn
        :color="isFavorite ? 'red' : 'grey'"
        variant="text"
        icon="mdi-heart"
        @click="toggleFavorite"
      />
    </v-card-actions>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const store = useStore()

const shortDescription = computed(() => {
  return props.product.description.length > 90
    ? props.product.description.slice(0, 90) + '...'
    : props.product.description
})

const isFavorite = computed(() => {
  return store.state.favorites.items.includes(props.product.id)
})

const toggleFavorite = () => {
  store.commit('favorites/TOGGLE_FAVORITE', props.product.id)
}

const goToDetail = () => {
  router.push(`/product/${props.product.id}`)
}
</script>