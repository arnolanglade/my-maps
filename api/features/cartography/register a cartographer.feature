Feature: Register a cartographer
  In order to work on map
  As Pepito
  I need to be registered as a cartographer

#Rule: Superficial validation

  Scenario: A cartographer cannot be registered as cartographer if the given email is not valid.
    When A cartographer is registered with a invalid email
    Then the error "The email is not a valid email address, example: mary@mail.com" is raised

  Scenario: A cartographer cannot be registered as cartographer if the given username is not valid.
    When A cartographer is registered with a invalid username
    Then the error "The username is too short, it should contains at least 3 characters" is raised


#Rule: A cartographer is automatically registered after an account creation

  Scenario: Pepito creates an account with valid credential
    Given Petito has created an account
    Then Pepito is registered as cartographer
