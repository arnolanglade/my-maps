Feature: Cartographer
  In order to work on map
  As cartographer
  I need to be registered as a cartographer

  Scenario: A cartographer is automatically registered after an account creation
    Given Pepito has created an account
    Then Pepito is registered as cartographer

  Scenario: A cartographer opens profile information
    Given the following cartographers "Pepito"
    When Pepito opens his profile
    Then Pepito gets his profile information

  Scenario: A cartographer asks for all registered cartographers
    Given the following cartographers "Pepito, Arnaud, Laure"
    When Pepito asks for all cartographers
    Then Pepito gets the cartographers "Arnaud, Laure"
