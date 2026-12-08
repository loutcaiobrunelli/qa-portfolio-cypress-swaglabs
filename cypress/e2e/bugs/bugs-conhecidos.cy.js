import ProdutosPage from '../../support/pages/ProdutosPage'
import CheckoutPage from '../../support/pages/CheckoutPage'

// Estes testes validam o comportamento CORRETO.
// Eles falham de propósito enquanto os bugs documentados no projeto manual existirem.

describe('Bugs conhecidos', () => {
  it('CT09 (BUG05) - problem_user: cada produto tem uma imagem diferente', () => {
    cy.login('problema')
    cy.get('img.inventory_item_img').then(($imgs) => {
      const fontes = [...$imgs].map((img) => img.getAttribute('src'))
      expect(new Set(fontes).size).to.equal(fontes.length)
    })
  })

  it('CT10 (BUG03) - problem_user: ordenar por preço do menor para o maior', () => {
    cy.login('problema')
    ProdutosPage.ordenarPor('lohi')
    ProdutosPage.precos().then(($precos) => {
      const lista = [...$precos].map((el) => Number(el.innerText.replace('$', '')))
      expect(lista).to.deep.equal([...lista].sort((a, b) => a - b))
    })
  })

  it('CT13 (BUG04) - problem_user: detalhe abre o produto clicado', () => {
    cy.login('problema')
    ProdutosPage.abrirProduto('Sauce Labs Backpack')
    cy.getByTest('inventory-item-name').should('have.text', 'Sauce Labs Backpack')
  })

  it('CT14 (BUG01) - problem_user: Last Name recebe o texto digitado', () => {
    cy.login('problema')
    ProdutosPage.adicionar('sauce-labs-backpack')
    ProdutosPage.abrirCarrinho()
    CheckoutPage.iniciar()
    cy.getByTest('lastName').type('Brunelli').should('have.value', 'Brunelli')
  })

  it('CT17 (BUG02) - error_user: botão Finish conclui a compra', () => {
    cy.login('erro')
    ProdutosPage.adicionar('sauce-labs-backpack')
    ProdutosPage.abrirCarrinho()
    CheckoutPage.iniciar()
    CheckoutPage.preencher({ nome: 'Caio', sobrenome: 'Brunelli', cep: '11000-000' })
    CheckoutPage.finalizar()
    cy.getByTest('complete-header').should('have.text', 'Thank you for your order!')
  })
})
