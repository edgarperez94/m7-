import api from '@/services/api'

export default {
  namespaced: true,
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),

  mutations: {
    SET_PRODUCTS(state, products) {
      state.items = products
    },
    ADD_PRODUCT(state, product) {
      if (!state.items.find(p => p.id === product.id)) {
        state.items.push(product)
      }
    },
    SET_LOADING(state, value) {
      state.loading = value
    },
    SET_ERROR(state, value) {
      state.error = value
    }
  },

  actions: {
    async fetchProducts({ commit }) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)

      try {
        const response = await api.get('/products?limit=0')
        commit('SET_PRODUCTS', response.data.products)
      } catch (error) {
        console.error('ERROR API:', error)
        commit('SET_ERROR', 'No se pudieron cargar los productos.')
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async fetchProductById({ commit }, id) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)

      try {
        const response = await api.get(`/products/${id}`)
        commit('ADD_PRODUCT', response.data)
      } catch (error) {
        console.error('ERROR API:', error)
        commit('SET_ERROR', 'Producto no encontrado.')
      } finally {
        commit('SET_LOADING', false)
      }
    }
  },

  getters: {
    allProducts: (state) => state.items,
    categories: (state) => ['all', ...new Set(state.items.map(p => p.category))]
  }
}