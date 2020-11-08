Feature: Authentication
  In order to access the application
  As Pepito
  I need an account

  Scenario: Pepito creates an account with valid credential
    When Pepito wants to creates an account with a valid email and valid password
    Then Pepito has an account to access the application

  Scenario: Pepito cannot create an account if the given passwords does not match.
    When Pepito wants to creates an account with a valid email and two different passwords
    Then Pepito gets the error "The both passwords does not match"

  Scenario: Pepito cannot create an account if the given email is not valid.
    When Pepito wants to creates an account with a invalid email
    Then Pepito gets the error "The email is not a valid email address, example: mary@mail.com"

  Scenario: Pepito cannot create an account if the given username is not valid.
    When Pepito wants to creates an account with a invalid username
    Then Pepito gets the error "The username is too short, it should contains at least 3 characters"

  Scenario: Pepito cannot create an account if the given password is not valid.
    When Pepito wants to creates an account with a invalid password
    Then Pepito gets the error "The password must contain at least 8 characters an uppercase letter, lowercase letter and a number"

  Scenario: Pepito cannot create an account if she has already have an account
    Given Pepito has an account on shared Share Catalogs
    When Pepito wants to creates another account with the same email
    Then Pepito gets the error "An account is already linked to this username"
