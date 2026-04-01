describe('Filtrado de productos', () => {
  it('permite filtrar productos por categoría', () => {
    cy.visit('/')

    cy.contains('Catálogo de productos')
    cy.contains('Cargando productos...', { timeout: 10000 })

    cy.get('input').first().click({ force: true })
    cy.contains('electronics').click({ force: true })

    cy.contains('Categoría:')
  })
})