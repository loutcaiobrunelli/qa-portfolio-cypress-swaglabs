class ProdutosPage {
  itens() {
    return cy.getByTest('inventory-item')
  }

  nomes() {
    return cy.getByTest('inventory-item-name')
  }

  precos() {
    return cy.getByTest('inventory-item-price')
  }

  ordenarPor(opcao) {
    cy.getByTest('product-sort-container').select(opcao)
  }

  adicionarTodos() {
    cy.get('[data-test^="add-to-cart"]').each(($botao) => cy.wrap($botao).click())
  }

  adicionar(produto) {
    cy.getByTest(`add-to-cart-${produto}`).click()
  }

  remover(produto) {
    cy.getByTest(`remove-${produto}`).click()
  }

  contadorDoCarrinho() {
    return cy.getByTest('shopping-cart-badge')
  }

  abrirCarrinho() {
    cy.getByTest('shopping-cart-link').click()
  }

  abrirProduto(nome) {
    cy.contains('[data-test="inventory-item-name"]', nome).click()
  }

  sair() {
    cy.get('#react-burger-menu-btn').click()
    cy.getByTest('logout-sidebar-link').click()
  }
}

export default new ProdutosPage()
