const STORAGE_KEY = 'vue-showcase-favorites'

function loadFavorites() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function saveFavorites(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // ignore storage errors
  }
}

export default {
  namespaced: true,
  state: () => ({
    items: loadFavorites()
  }),

  mutations: {
    TOGGLE_FAVORITE(state, productId) {
      const exists = state.items.includes(productId)

      if (exists) {
        state.items = state.items.filter(id => id !== productId)
      } else {
        state.items.push(productId)
      }

      saveFavorites(state.items)
    }
  },

  getters: {
    favoriteIds: (state) => state.items
  }
}
