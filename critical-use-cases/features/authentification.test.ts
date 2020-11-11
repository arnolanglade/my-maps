describe('Authentication ', () => {
  before(() => {
    cy.task('storage:reset');
  });

  it('An user creates an account, use it to access the application', () => {
    cy.visit(`/accounts/create`);

    cy.get('form').within(() => {
      cy.get('#username').eq(0).type('arn0');
      cy.get('#password').eq(0).type('Password1');
      cy.get('#secondPassword').eq(0).type('Password1');
      cy.get('#email').eq(0).type('al@gmail.com');
      cy.contains('Create your account').click();
    });

    cy.location('pathname').should('eq', `/login`);

    cy.get('form').within(() => {
      cy.get('#username').eq(0).type('arn0');
      cy.get('#password').eq(0).type('Password1');
      cy.contains('Login').click();
    });

    cy.location('pathname').should('eq', `/maps`);
  });
});
