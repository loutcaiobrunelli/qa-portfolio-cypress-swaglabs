Cypress.Commands.add('login', (perfil = 'padrao') => {
  cy.fixture('usuarios').then((usuarios) => {
    const { usuario, senha } = usuarios[perfil]
    cy.session(perfil, () => {
      cy.visit('/')
      cy.get('[data-test="username"]').type(usuario)
      cy.get('[data-test="password"]').type(senha, { log: false })
      cy.get('[data-test="login-button"]').click()
      cy.url().should('include', '/inventory.html')
    })
  })
  cy.visit('/inventory.html', { failOnStatusCode: false })
})

Cypress.Commands.add('getByTest', (valor) => cy.get(`[data-test="${valor}"]`))
