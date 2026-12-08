import ProdutosPage from '../support/pages/ProdutosPage'

const textos = ($els) => [...$els].map((el) => el.innerText)
const valores = ($els) => [...$els].map((el) => Number(el.innerText.replace('$', '')))

describe('Produtos', () => {
  beforeEach(() => cy.login('padrao'))

  it('CT23 - lista mostra os 6 produtos', () => {
    ProdutosPage.itens().should('have.length', 6)
  })

  it('CT03 - ordenar por nome Z-A', () => {
    ProdutosPage.ordenarPor('za')
    ProdutosPage.nomes().then(($nomes) => {
      const lista = textos($nomes)
      expect(lista).to.deep.equal([...lista].sort().reverse())
    })
  })

  it('CT24 - ordenar por preço do menor para o maior', () => {
    ProdutosPage.ordenarPor('lohi')
    ProdutosPage.precos().then(($precos) => {
      const lista = valores($precos)
      expect(lista).to.deep.equal([...lista].sort((a, b) => a - b))
    })
  })

  it('CT25 - ordenar por preço do maior para o menor', () => {
    ProdutosPage.ordenarPor('hilo')
    ProdutosPage.precos().then(($precos) => {
      const lista = valores($precos)
      expect(lista).to.deep.equal([...lista].sort((a, b) => b - a))
    })
  })

  it('CT26 - detalhe abre o produto clicado com o mesmo preço da lista', () => {
    ProdutosPage.abrirProduto('Sauce Labs Backpack')
    cy.getByTest('inventory-item-name').should('have.text', 'Sauce Labs Backpack')
    cy.getByTest('inventory-item-price').should('have.text', '$29.99')
  })
})
