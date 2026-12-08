import ProdutosPage from '../support/pages/ProdutosPage'

describe('Carrinho', () => {
  beforeEach(() => cy.login('padrao'))

  it('CT04 - adicionar todos os produtos mostra 6 no contador', () => {
    ProdutosPage.adicionarTodos()
    ProdutosPage.contadorDoCarrinho().should('have.text', '6')
  })

  it('CT05 - remover produto pela lista diminui o contador', () => {
    ProdutosPage.adicionarTodos()
    ProdutosPage.remover('sauce-labs-backpack')
    ProdutosPage.contadorDoCarrinho().should('have.text', '5')
  })

  it('CT27 - produtos adicionados aparecem no carrinho', () => {
    ProdutosPage.adicionar('sauce-labs-backpack')
    ProdutosPage.adicionar('sauce-labs-bike-light')
    ProdutosPage.abrirCarrinho()
    cy.getByTest('inventory-item').should('have.length', 2)
    cy.getByTest('inventory-item-name').should('contain', 'Sauce Labs Backpack').and('contain', 'Sauce Labs Bike Light')
  })

  it('CT28 - carrinho continua com os itens depois de recarregar a página', () => {
    ProdutosPage.adicionar('sauce-labs-backpack')
    cy.reload()
    ProdutosPage.contadorDoCarrinho().should('have.text', '1')
  })

  it('CT29 - remover item dentro do carrinho esvazia a lista', () => {
    ProdutosPage.adicionar('sauce-labs-backpack')
    ProdutosPage.abrirCarrinho()
    ProdutosPage.remover('sauce-labs-backpack')
    cy.getByTest('inventory-item').should('not.exist')
    ProdutosPage.contadorDoCarrinho().should('not.exist')
  })
})
