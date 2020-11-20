Feature: Reset password
  In order to access the application if I don't remember my password
  As Pepito
  I need to reset my password

#Rule: Superficial validation

  Scenario: Pepito cannot ask for a new password if the given email is not valid.
    When Pepito wants to ask for a new password with a invalid email
    Then Pepito gets the error "The email is not a valid email address, example: mary@mail.com"

#Rule: The password renewal token is only generated if the given username matches an account

  Scenario: Pepito asks for a new password with his email
    Given Pepito has an account
    When Pepito wants to reset his password with his email
    Then A renewal password token is generated
    And notification with the reset password url is sent to Pepito

  Scenario: Pepito asks for a new password with a wrong email
    Given Pepito has an account
    When Pepito wants to reset his password with wrong email
    Then A renewal password token is not generated


#Rule: Superficial validation

  Scenario: Pepito cannot reset an account if the given password is not valid.
    When Pepito wants to reset his password with an account with a invalid password
    Then Pepito gets the error "The password must contain at least 8 characters an uppercase letter, lowercase letter and a number"

  Scenario: Pepito cannot reset an account if the given passwords does not match.
    When Pepito wants to reset his password with two different passwords
    Then Pepito gets the error "The both passwords does not match"


#Rule: Pepito can only reset his password if his account has a password renewal token

  Scenario: Pepito resets his password after asking for a new password
    Given Pepito has an account with renewal password token
    When Pepito resets his password
    Then Pepito's account has not more a renewal password token
    Then Pepito can log in with his new password

  Scenario: Pepito cannot reset his password if his account do not have any renewal password token
    Given Pepito has an account without any renewal password token
    When Pepito try to reset his password
    Then Pepito gets the error "You cannot reset your password, please ask for password renewal"