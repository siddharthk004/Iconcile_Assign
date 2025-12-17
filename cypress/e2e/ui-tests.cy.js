Cypress.on('uncaught:exception', () => {
    return false
  })
  
  describe('UI Automation Tests - MUI Components', () => {
  
    it('Text Field Interaction', () => {
      cy.visit('https://mui.com/material-ui/react-text-field/')
  
      cy.get('input[type="text"]').first()
        .type('Siddharth')
        .should('have.value', 'Siddharth')
    })
  
    it('Dropdown Selection', () => {
      cy.visit('https://mui.com/material-ui/react-select/')
  
      cy.contains('Open select').click({ force: true })
      cy.contains('Option 1').click({ force: true })
      cy.contains('Option 1').should('exist')
    })
  
    it('Autocomplete Selection', () => {
        cy.visit('https://mui.com/material-ui/react-autocomplete/')
      
        // Get the first visible autocomplete input
        cy.get('input')
          .filter(':visible')
          .first()
          .type('In')
      
        // Wait for options and select the first one
        cy.get('li[role="option"]')
          .should('have.length.greaterThan', 0)
          .first()
          .click({ force: true })
      
        // Assert input has a value
        cy.get('input')
          .filter(':visible')
          .first()
          .invoke('val')
          .should('not.be.empty')
      })          
  
    it('Table Validation', () => {
      cy.visit('https://mui.com/material-ui/react-table/')
  
      cy.get('table tbody tr')
        .should('have.length.greaterThan', 0)
    })
  
  })
  