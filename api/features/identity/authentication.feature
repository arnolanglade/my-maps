Feature: Authentication
  In order to work on My Maps
  As Pepito
  I need to log in

#Rule: Users can access the application with valid credential (they have to match an existing account)

  @in_memory
  Scenario: Pepito logs in with valid credentials on My Maps
    Given Pepito has an account on My Maps
    When Pepito wants to log in with valid credentials
    Then Pepito is successfully log in

  @in_memory
  Scenario: Pepito cannot log in with wrong credentials on My Maps
    Given Pepito has an account on My Maps
    When Pepito wants to log in with wrong credentials
    Then Pepito cannot log in

  @in_memory
  Scenario: Pepito cannot log in with wrong credentials on My Maps
    Given Pepito has an account on My Maps
    And Pepito is authenticated
    When Pepito logs out
    Then Pepito cannot access My Maps
