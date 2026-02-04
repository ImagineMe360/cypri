/// <reference types="cypress" />

describe('Input Feature Test', () => {
  it('should display entered text after clicking submit', () => {
    cy.visit('/')
    cy.get('[data-testid="text-input"]').type('Hello Cypress')
    cy.get('[data-testid="submit-btn"]').click()
    cy.get('[data-testid="result-text"]').should(
      'contain.text',
      'You typed: Hello Cypress'
    )
  })
})
