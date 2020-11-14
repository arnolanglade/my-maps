Feature: Reset password
  In order to access the application if I don't remember my password
  As Pepito
  I need to reset my password

#Rule: The password renewal token is only generated if the given username matches an account

  Scenario: Pepito resets his password
    Given Pepito has an account with the email "pepito@gmail.com"
    When Pepito wants to reset his password with the email "pepito@gmail.com"
    Then A renewal password token is generated
