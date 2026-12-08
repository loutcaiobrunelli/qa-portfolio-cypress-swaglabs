# QA Portfolio – Automação E2E com Cypress (Swag Labs)

[![Testes E2E Cypress](https://github.com/loutcaiobrunelli/qa-portfolio-cypress-swaglabs/actions/workflows/cypress.yml/badge.svg)](https://github.com/loutcaiobrunelli/qa-portfolio-cypress-swaglabs/actions/workflows/cypress.yml)

Automação de testes de interface com **Cypress** na [Swag Labs](https://www.saucedemo.com), loja virtual feita para prática de testes.

Este projeto é a continuação do meu [projeto de testes manuais do Swag Labs](https://github.com/loutcaiobrunelli/qa-portfolio-swaglabs): peguei os casos de teste que escrevi lá, automatizei os principais e criei novos cenários. Os IDs (CT01, CT02…) seguem a mesma numeração.

## O que é testado

| Arquivo | Cenários |
|---|---|
| `01-login.cy.js` | Login válido, usuário bloqueado, senha errada, campos obrigatórios, logout e acesso sem login |
| `02-produtos.cy.js` | Quantidade de produtos, ordenação por nome e por preço, página de detalhe |
| `03-carrinho.cy.js` | Adicionar e remover itens, contador, itens no carrinho, carrinho após recarregar a página |
| `04-checkout.cy.js` | Campos obrigatórios, cálculo de subtotal + taxa (8%) + total, compra completa |
| `bugs/bugs-conhecidos.cy.js` | Bugs que encontrei no teste manual (problem_user e error_user) |

**Total:** 21 testes de regressão + 5 testes de bugs conhecidos.

## Como está organizado

- **Page Objects** (`cypress/support/pages`): cada tela tem sua classe com as ações. Se um seletor mudar, ajusto em um lugar só.
- **Comando customizado `cy.login()`** com `cy.session`: o login é feito uma vez e reaproveitado, o que deixa a suíte mais rápida.
- **Fixtures** (`cypress/fixtures`): usuários e dados do checkout ficam separados do código.
- **Seletores `data-test`**: mais estáveis do que classes CSS ou textos.

## Bugs conhecidos

Os testes da pasta `bugs/` validam o comportamento **correto**. Por isso eles falham enquanto os bugs existirem, e cada falha confirma um bug documentado no projeto manual:

| Teste | Bug |
|---|---|
| CT09 | problem_user: todos os produtos com a mesma imagem |
| CT10 | problem_user: ordenação por preço não funciona |
| CT13 | problem_user: detalhe abre o produto errado |
| CT14 | problem_user: Last Name não recebe o texto |
| CT17 | error_user: botão Finish não conclui a compra |

No GitHub Actions eles rodam em um job separado, que não quebra a pipeline. Os prints das falhas ficam salvos na execução.

## Integração contínua

A pipeline roda a cada push na `main`, toda segunda-feira às 8h e sob demanda (aba Actions → "Run workflow"), no Chrome.

## Como executar

```bash
npm install
npm test            # regressão
npm run test:bugs   # bugs conhecidos
npm run cy:open     # modo interativo
```

## Tecnologias

Cypress · JavaScript · Page Objects · GitHub Actions

Autor: Caio Marcelo Brunelli da Silva – [LinkedIn](https://www.linkedin.com/in/caiobrunelli)
