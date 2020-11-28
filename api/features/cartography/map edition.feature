Feature: Map edition
  In order to remember a marker is located
  As a user
  I need to add marker on a map

#Rule: Superficial validation

  Scenario: Pepito cannot create a map if the given name is empty
    When Pepito wants to create a map with an empty name
    Then Pepito gets the error "The name of the map should not be empty"

#Rule: The password renewal token is only generated if the given username matches an account

  Scenario: Pepito creates a map
    Given Pepito has an account
    When Pepito wants to create a map "Bons plan sur Nantes"
    Then The map is created

#Rule: Cartographer only sees his maps

  Scenario: Cartographer map list
    Given the following cartographers "Pepito, Arnaud"
    And Arnaud has created a map "Bon plan Bordeaux"
    And Pepito has created a map "Bon plan Nantes"
    When Pepito gets his maps
    Then Pepito only gets the map "Bon plan Nantes"
    And Pepito cannot see the map "Bon plan Bordeaux"

#Rule: Cartographer can add markers on his maps

  Scenario: Add a marker on a map
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bon plan Nantes"
    When Pepito adds a marker "Bubar" on the map "Bon plan Nantes"
    Then the marker "Bubar" has been added to "Bon plan Nantes"