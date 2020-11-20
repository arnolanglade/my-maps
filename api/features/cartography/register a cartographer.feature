Feature: Register a cartographer
  In order to work on map
  As Pepito
  I need to be registered as a cartographer

#Rule: A cartographer is automatically registered after an account creation

  Scenario: Register a new cartographer
    Given Petito has created an account
    Then Pepito is registered as cartographer
