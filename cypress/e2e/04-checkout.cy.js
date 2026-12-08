import ProdutosPage from '../support/pages/ProdutosPage'
import CheckoutPage from '../support/pages/CheckoutPage'

describe('Checkout', () => {
  let cliente

  before(() => {
    cy.fixture('checkout').then((dados) => (cliente = dados))
  })

  beforeEach(() => {
    cy.login('padrao')
    ProdutosPage.adicionar('sauce-labs-backpack')
    ProdutosPage.adicionar('sauce-labs-fleece-jacket')
    ProdutosPage.abrirCarrinho()
    CheckoutPage.iniciar()
  })

  it('CT06 - campos vazios exigem o primeiro nome', () => {
    CheckoutPage.preencher({})
    CheckoutPage.mensagemDeErro().should('contain', 'First Name is required')
  })

  it('CT30 - sem sobrenome exige o Last Name', () => {
    CheckoutPage.preencher({ nome: cliente.nome, cep: cliente.cep })
    CheckoutPage.mensagemDeErro().should('contain', 'Last Name is required')
  })

  it('CT31 - sem CEP exige o Postal Code', () => {
    CheckoutPage.preencher({ nome: cliente.nome, sobrenome: cliente.sobrenome })
    CheckoutPage.mensagemDeErro().should('contain', 'Postal Code is required')
  })

  it('CT08 - subtotal, taxa e total batem com os preços dos produtos', () => {
    CheckoutPage.preencher(cliente)
    CheckoutPage.valor('subtotal-label').then((subtotal) => {
      expect(subtotal).to.be.closeTo(29.99 + 49.99, 0.001)
      CheckoutPage.valor('tax-label').then((taxa) => {
        expect(taxa).to.be.closeTo(Math.round(subtotal * 0.08 * 100) / 100, 0.001)
        CheckoutPage.valor('total-label').then((total) => {
          expect(total).to.be.closeTo(subtotal + taxa, 0.001)
        })
      })
    })
  })

  it('CT07 - checkout completo mostra a confirmação e esvazia o carrinho', () => {
    CheckoutPage.preencher(cliente)
    CheckoutPage.finalizar()
    cy.getByTest('complete-header').should('have.text', 'Thank you for your order!')
    ProdutosPage.contadorDoCarrinho().should('not.exist')
  })
})
