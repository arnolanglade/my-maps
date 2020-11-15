Feature: Reset password
  In order to access the application if I don't remember my password
  As Pepito
  I need to reset my password

#Rule: The password renewal token is only generated if the given username matches an account

  Scenario: Pepito asks for a new password with his email
    Given Pepito has an account
    When Pepito wants to reset his password with his email
    Then A renewal password token is generated
    And A notification is sent to Pepito

  Scenario: Pepito asks for a new password with a wrong email
    Given Pepito has an account
    When Pepito wants to reset his password with wrong email
    Then A renewal password token is not generated
