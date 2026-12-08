class CheckoutPage {
  iniciar() {
    cy.getByTest('checkout').click()
  }

  preencher({ nome, sobrenome, cep }) {
    if (nome) cy.getByTest('firstName').type(nome)
    if (sobrenome) cy.getByTest('lastName').type(sobrenome)
    if (cep) cy.getByTest('postalCode').type(cep)
    cy.getByTest('continue').click()
  }

  finalizar() {
    cy.getByTest('finish').click()
  }

  mensagemDeErro() {
    return cy.getByTest('error')
  }

  valor(campo) {
    return cy.getByTest(campo).invoke('text').then((texto) => Number(texto.split('$')[1]))
  }
}

export default new CheckoutPage()
