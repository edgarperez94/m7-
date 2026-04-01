import { createStore } from 'vuex'
import favoritesModule from '@/store/modules/favorites'

describe('favorites Vuex module', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  function buildStore() {
    return createStore({
      modules: { favorites: favoritesModule }
    })
  }

  it('inicia con items vacíos', () => {
    const store = buildStore()
    expect(store.state.favorites.items).toEqual([])
  })

  it('agrega un producto a favoritos', () => {
    const store = buildStore()
    store.commit('favorites/TOGGLE_FAVORITE', 5)
    expect(store.state.favorites.items).toContain(5)
  })

  it('quita un producto de favoritos si ya estaba', () => {
    const store = buildStore()
    store.commit('favorites/TOGGLE_FAVORITE', 5)
    store.commit('favorites/TOGGLE_FAVORITE', 5)
    expect(store.state.favorites.items).not.toContain(5)
  })

  it('persiste favoritos en localStorage', () => {
    const store = buildStore()
    store.commit('favorites/TOGGLE_FAVORITE', 3)
    const stored = JSON.parse(localStorage.getItem('vue-showcase-favorites'))
    expect(stored).toContain(3)
  })

  it('el getter favoriteIds devuelve el array de ids', () => {
    const store = buildStore()
    store.commit('favorites/TOGGLE_FAVORITE', 7)
    expect(store.getters['favorites/favoriteIds']).toContain(7)
  })
})
