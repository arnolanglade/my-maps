Feature: Authentication
  In order to access the application
  As Pepito
  I need an account

#Rule: Superficial validation

  Scenario: Pepito cannot create an account if the given email is not valid.
    When Pepito wants to creates an account with a invalid email
    Then Pepito gets the error "The email is not a valid email address, example: mary@mail.com"

  Scenario: Pepito cannot create an account if the given username is not valid.
    When Pepito wants to creates an account with a invalid username
    Then Pepito gets the error "The username is too short, it should contains at least 3 characters"

  Scenario: Pepito cannot create an account if the given password is not valid.
    When Pepito wants to creates an account with a invalid password
    Then Pepito gets the error "The password must contain at least 8 characters an uppercase letter, lowercase letter and a number"

  Scenario: Pepito cannot create an account if the given passwords does not match.
    When Pepito wants to creates an account with two different passwords
    Then Pepito gets the error "The both passwords does not match"


#Rule: Pepito can create an account if he provides valid data

  Scenario: Pepito creates an account with valid credential
    When Pepito wants to creates an account with valid data
    Then Pepito has an account to access the application
    And A notification to welcome him is sent to Pepito


#Rule: Pepito cannot create an account with an existing username

  Scenario: Pepito cannot create an account if he already has an account
    Given Pepito has already an account with the username pepito
    When Pepito wants to creates another account with the same username
    Then Pepito gets the error "An account is already linked to this username"
