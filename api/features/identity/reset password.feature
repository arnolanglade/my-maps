Feature: Reset password
  In order to access the application if I don't remember my password
  As Pepito
  I need to reset my password

### Ask for a new password

  Scenario: Pepito cannot ask for a new password if the given email is not valid.
    When Pepito tries to ask for a new password with a invalid email
    Then Pepito gets the error "The email is not a valid email address, example: mary@mail.com"

  Scenario: The password renewal token is only generated if the given username matches an account
    Given Pepito has an account
    When Pepito asks for a new password with his email
    Then A renewal password token is generated
    And notification with the reset password url is sent to Pepito

  Scenario: The password renewal token is not generated if the given username does not exist
    Given Pepito has an account
    When Pepito asks for a new password with wrong email
    Then A renewal password token is not generated

  Scenario: Pepito cannot reset an account if the given password is not valid.
    When Pepito tries to reset his password with an account with a invalid password
    Then Pepito gets the error "The password must contain at least 8 characters an uppercase letter, lowercase letter and a number"

### Reset password

  Scenario: Pepito cannot reset an account if the given passwords does not match.
    When Pepito tries to reset his password with two different passwords
    Then Pepito gets the error "The both passwords does not match"

  Scenario: A user can only reset his password if his account has a password renewal token
    Given Pepito has an account with renewal password token
    When Pepito resets his password
    Then Pepito's account has not more a renewal password token
    Then Pepito can log in with his new password

  Scenario: A user cannot reset his password if his account do not have any renewal password token
    Given Pepito has an account without any renewal password token
    When Pepito tries to reset his password
    Then Pepito gets the error "You cannot reset your password, please ask for password renewal"