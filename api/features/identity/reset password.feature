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


#Rule: Pepito can only reset his password if his account has a password renewal token

  Scenario: Pepito changes his password after asking for a new password
    Given Pepito has an account with renewal password token
    When Pepito changes his password
    Then Pepito's account has not more a renewal password token
    Then Pepito can log in with his new password

  Scenario: Pepito cannot changes his password if his account do not have any renewal password token
    Given Pepito has an account without any renewal password token
    When Pepito try to change his password
    Then Pepito gets the error "You cannot change your password, please ask for password renewal"