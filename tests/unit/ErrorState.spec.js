import { mount } from '@vue/test-utils'
import ErrorState from '@/components/ErrorState.vue'

describe('ErrorState.vue', () => {
  it('muestra correctamente el mensaje de error', () => {
    const wrapper = mount(ErrorState, {
      props: {
        message: 'No se pudieron cargar los productos.'
      }
    })

    expect(wrapper.text()).toContain('No se pudieron cargar los productos.')
  })
})