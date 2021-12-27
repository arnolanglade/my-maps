Feature: Create an account to access the application
  In order to access the application
  As Pepito
  I need an account to login

### Account creation

  Scenario: Pepito cannot create an account if the given email is not valid.
    When Pepito tries to create an account with a invalid email
    Then Pepito gets the error "The email is not a valid email address, example: mary@mail.com"

  Scenario: Pepito cannot create an account if the given username is not valid.
    When Pepito tries to create an account with a invalid username
    Then Pepito gets the error "The username is too short, it should contains at least 3 characters"

  Scenario: Pepito cannot create an account if the given password is not valid.
    When Pepito tries to create an account with a invalid password
    Then Pepito gets the error "The password must contain at least 8 characters an uppercase letter, lowercase letter and a number"

  Scenario: Pepito cannot create an account if the given passwords does not match.
    When Pepito tries to create an account with two different passwords
    Then Pepito gets the error "The both passwords does not match"

  Scenario: Pepito create an account with valid credential
    When Pepito create an account with valid data
    Then Pepito has an account to access the application
    And A notification to welcome him is sent to Pepito

  Scenario: Pepito cannot create an account if he already has an account
    Given Pepito has already an account with the username pepito
    When Pepito tries to create another account with the same username
    Then Pepito gets the error "An account is already linked to this username"

### Login

  Scenario: Pepito logs in with valid credentials
    Given Pepito has an account
    When Pepito wants to log in with valid credentials
    Then Pepito is successfully log in

  Scenario: Pepito cannot log in with wrong credentials
    Given Pepito has an account
    When Pepito wants to log in with wrong credentials
    Then Pepito cannot log in

  Scenario: Pepito cannot log in with wrong credentials
    Given Pepito has an account
    And Pepito is authenticated
    When Pepito logs out
    Then Pepito cannot access the application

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

### Grant to new role

  Scenario: An admin can grant a user to a new role
    Given an administrator account "arn0"
    And a user account "Pepito"
    When "arn0" grants "Pepito" to admin role
    Then Pepito is an admin

  Scenario: A user cannot grant another user to a new role
    Given a user account "laure"
    And a user account "Pepito"
    When "laure" tries to grant "Pepito" to admin role
    Then Pepito gets the error "Only administrator can perform this action"

  Scenario: An admin can grant a user to a new role
    Given an administrator account "arn0"
    And a user account "Pepito"
    When "arn0" tries to grant "Pepito" to unknown role
    Then Pepito gets the error "The role does not exist, available role are ROLE_ADMIN, ROLE_USER"
