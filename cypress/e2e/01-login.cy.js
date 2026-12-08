import LoginPage from '../support/pages/LoginPage'
import ProdutosPage from '../support/pages/ProdutosPage'

describe('Login', () => {
  let usuarios

  before(() => {
    cy.fixture('usuarios').then((dados) => (usuarios = dados))
  })

  beforeEach(() => LoginPage.visitar())

  it('CT01 - login com credenciais válidas abre a página de produtos', () => {
    LoginPage.entrar(usuarios.padrao.usuario, usuarios.padrao.senha)
    cy.url().should('include', '/inventory.html')
    cy.getByTest('title').should('have.text', 'Products')
  })

  it('CT02 - usuário bloqueado recebe mensagem de bloqueio', () => {
    LoginPage.entrar(usuarios.bloqueado.usuario, usuarios.bloqueado.senha)
    LoginPage.mensagemDeErro().should('contain', 'Sorry, this user has been locked out.')
    cy.url().should('not.include', '/inventory.html')
  })

  it('CT19 - senha incorreta mostra mensagem de credenciais inválidas', () => {
    LoginPage.entrar(usuarios.senhaErrada.usuario, usuarios.senhaErrada.senha)
    LoginPage.mensagemDeErro().should('contain', 'Username and password do not match')
  })

  it('CT20 - usuário em branco é obrigatório', () => {
    LoginPage.entrar(null, usuarios.padrao.senha)
    LoginPage.mensagemDeErro().should('contain', 'Username is required')
  })

  it('CT21 - senha em branco é obrigatória', () => {
    LoginPage.entrar(usuarios.padrao.usuario, null)
    LoginPage.mensagemDeErro().should('contain', 'Password is required')
  })

  it('CT22 - logout volta para o login e bloqueia acesso direto aos produtos', () => {
    LoginPage.entrar(usuarios.padrao.usuario, usuarios.padrao.senha)
    ProdutosPage.sair()
    cy.getByTest('login-button').should('be.visible')
    cy.visit('/inventory.html', { failOnStatusCode: false })
    LoginPage.mensagemDeErro().should('contain', "You can only access '/inventory.html' when you are logged in")
  })
})
