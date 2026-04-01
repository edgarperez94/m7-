export default {
  namespaced: true,
  state: () => ({
    category: 'all',
    search: ''
  }),

  mutations: {
    SET_CATEGORY(state, category) {
      state.category = category
    },
    SET_SEARCH(state, value) {
      state.search = value ?? ''
    }
  }
}