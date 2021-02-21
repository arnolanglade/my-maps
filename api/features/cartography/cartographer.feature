Feature: Cartographer
  In order to work on map
  As cartographer
  I need to be registered as a cartographer

#Rule: A cartographer is automatically registered after an account creation

  Scenario: Register a new cartographer
    Given Pepito has created an account
    Then Pepito is registered as cartographer

#Rule: Cartographer gets profile information

  Scenario: Register a new cartographer
    Given the following cartographers "Pepito"
    When Pepito opens his profile
    Then Pepito gets his profile information

#Rule: A cartographer asks for all other cartographers registered on the application

  Scenario: Search a cartographer
    Given the following cartographers "Pepito, Arnaud, Laure"
    When Pepito ask for all cartographers
    Then Pepito gets the cartographers "Arnaud, Laure"
