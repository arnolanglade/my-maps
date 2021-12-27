Feature: Cartographer
  In order to work on map
  As cartographer
  I need to be registered as a cartographer

  Scenario: A cartographer is automatically registered after an account creation
    Given Pepito has created an account
    Then Pepito is registered as cartographer

  ### Open profile

  Scenario: A cartographer opens profile information
    Given the following cartographers "Pepito"
    When Pepito opens his profile
    Then Pepito gets his profile information

  ### Get all cartographers

  Scenario: A cartographer asks for all registered cartographers
    Given the following cartographers "Pepito, Arnaud, Laure"
    When Pepito asks for all cartographers
    Then Pepito gets the cartographers "Arnaud, Laure"

  ### Get all cartographer data grid rows

  Scenario: Only cartographers who are administrator can list all cartographers
    Given an administrator "arn0"
    And the following cartographers "Pepito, Laure"
    When arn0 gets all registered cartographers
    Then Pepito gets the cartographers "arn0, Pepito, Laure"

  Scenario: A single cartographer cannot list all cartographers
    Given the following cartographer "Pepito"
    When Pepito gets all registered cartographers
    Then Pepito does not get any cartographers

  ### Toggle cartographer premium status

  Scenario: Only an administrators can toggles premium status
    And the following cartographers "Pepito, Laure"
    When Laure tries to grant Pepito to premium cartographer
    Then Pepito gets the error "Only administrator can perform this action"

  @BFF
  Scenario: Administrators toggles cartographer premium status
    Given an administrator account "arn0"
    Given a user account "Pepito"
    Given a user account "Laure"
    Given an administrator "arn0"
    And the following cartographers "Pepito, Laure"
    When arn0 grants Pepito to premium cartographer
    Then Pepito is a premium cartographer
    And Pepito is an premium user
