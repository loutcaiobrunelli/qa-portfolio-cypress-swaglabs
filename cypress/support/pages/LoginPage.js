class LoginPage {
  visitar() {
    cy.visit('/')
  }

  entrar(usuario, senha) {
    if (usuario) cy.getByTest('username').type(usuario)
    if (senha) cy.getByTest('password').type(senha, { log: false })
    cy.getByTest('login-button').click()
  }

  mensagemDeErro() {
    return cy.getByTest('error')
  }
}

export default new LoginPage()
