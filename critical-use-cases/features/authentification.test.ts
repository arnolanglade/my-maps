describe('Authentication ', () => {
  before(() => {
    cy.task('storage:reset');
  });

  it('Pepito successfully creates an account and he is redirected to the login page', () => {
    cy.visit(`/accounts/create`);

    cy.get('form').within(() => {
      cy.get('#username').eq(0).type('arn0');
      cy.get('#password').eq(0).type('Password1');
      cy.get('#secondPassword').eq(0).type('Password1');
      cy.get('#email').eq(0).type('al@gmail.com');
      cy.get('button').click();
    });

    cy.location('pathname').should('eq', `/login`);
  });

  it('Pepito successfully logs in and he is redirected to the map edition page', () => {
    cy.visit(`/login`);

    cy.get('form').within(() => {
      cy.get('#username').eq(0).type('arn0');
      cy.get('#password').eq(0).type('Password1');
      cy.get('button').click();
    });

    cy.location('pathname').should('eq', `/maps`);
  });
});
