import { createStore } from 'vuex'
import products from './modules/products'
import filters from './modules/filters'
import favorites from './modules/favorites'

export default createStore({
  modules: {
    products,
    filters,
    favorites
  },

  getters: {
    filteredProducts(state) {
      let products = state.products.items
      const category = state.filters.category
      const search = (state.filters.search || '').toLowerCase()

      if (category !== 'all') {
        products = products.filter(product => product.category === category)
      }

      if (search) {
        products = products.filter(product =>
          product.title.toLowerCase().includes(search)
        )
      }

      return products
    },

    favoriteProducts(state) {
      return state.products.items.filter(product =>
        state.favorites.items.includes(product.id)
      )
    }
  }
})