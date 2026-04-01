import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import ProductCard from '@/components/ProductCard.vue'

const product = {
  id: 1,
  title: 'Laptop Gamer',
  price: 999,
  category: 'electronics',
  description: 'Laptop de alto rendimiento para videojuegos',
  thumbnail: 'https://via.placeholder.com/150',
  rating: 4.5,
  stock: 10
}

function buildStore(favoriteItems = []) {
  return createStore({
    state: {
      favorites: { items: favoriteItems }
    },
    mutations: {
      'favorites/TOGGLE_FAVORITE': jest.fn()
    }
  })
}

describe('ProductCard.vue', () => {
  it('renderiza correctamente la información del producto', () => {
    const wrapper = mount(ProductCard, {
      props: { product },
      global: {
        plugins: [buildStore()],
        stubs: { 'router-link': true, 'v-rating': true }
      }
    })

    expect(wrapper.text()).toContain('Laptop Gamer')
    expect(wrapper.text()).toContain('electronics')
    expect(wrapper.text()).toContain('999')
  })

  it('muestra el corazón en gris cuando el producto no es favorito', () => {
    const wrapper = mount(ProductCard, {
      props: { product },
      global: {
        plugins: [buildStore()],
        stubs: { 'router-link': true, 'v-rating': true }
      }
    })

    const heartBtn = wrapper.find('[icon="mdi-heart"]')
    expect(heartBtn.exists()).toBe(false) // v-btn rendered as stub
    // La propiedad isFavorite debe ser false
    expect(wrapper.vm.isFavorite).toBe(false)
  })

  it('detecta que un producto está en favoritos', () => {
    const wrapper = mount(ProductCard, {
      props: { product },
      global: {
        plugins: [buildStore([1])],
        stubs: { 'router-link': true, 'v-rating': true }
      }
    })

    expect(wrapper.vm.isFavorite).toBe(true)
  })

  it('trunca la descripción a 90 caracteres', () => {
    const longProduct = {
      ...product,
      description: 'A'.repeat(100)
    }

    const wrapper = mount(ProductCard, {
      props: { product: longProduct },
      global: {
        plugins: [buildStore()],
        stubs: { 'router-link': true, 'v-rating': true }
      }
    })

    expect(wrapper.vm.shortDescription.length).toBe(93) // 90 + '...'
    expect(wrapper.vm.shortDescription.endsWith('...')).toBe(true)
  })

  it('no trunca la descripción si es corta', () => {
    const wrapper = mount(ProductCard, {
      props: { product },
      global: {
        plugins: [buildStore()],
        stubs: { 'router-link': true, 'v-rating': true }
      }
    })

    expect(wrapper.vm.shortDescription).toBe(product.description)
  })
})
