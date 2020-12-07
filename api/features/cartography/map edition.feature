Feature: Map edition
  In order to remember a marker is located
  As a user
  I need to add marker on a map

#Rule: Map creation - Superficial validation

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

  Scenario: Cartographer open his maps
    Given the following cartographers "Pepito"
    And Pepito has created a map "Bon plan Nantes"
    When Pepito opens the map "Bon plan Nantes"
    Then Pepito gets the map "Bon plan Nantes"

  Scenario: Cartographer cannot open someone else's map
    Given the following cartographers "Pepito, Arnaud"
    And Pepito has created a map "Bon plan Nantes"
    When Arnaud opens the map "Bon plan Nantes"
    Then Arnaud cannot open the map "Bon plan Nantes"

#Rule: Add marker - Superficial validation

  Scenario: Pepito cannot add marker on unknown map
    When Pepito wants to add marker on unknown map
    Then Pepito gets the error "The map does not exist"

  Scenario: Pepito cannot add marker with an invalid location
    When Pepito wants to add marker with an invalid location
    Then Pepito gets the error "The marker location is invalid"

  Scenario: Pepito cannot add marker if the marker have been already added to the map
    Given a map with a marker identified by "poi.123456876"
    When Pepito wants to add marker identified by "poi.123456876"
    Then Pepito gets the error "The marker have been already added to the map"

#Rule: Cartographer can add markers on *his* maps

  Scenario: A cartographer adds a marker on his map
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bon plan Nantes"
    When Pepito adds a marker "Bubar" on the map "Bon plan Nantes"
    Then the marker "Bubar" has been added to "Bon plan Nantes"

  Scenario: A cartographer can't add a marker on someone else's map
    Given the following cartographer "Pepito, Arnaud"
    And Pepito has created a map "Bon plan Nantes"
    And Arnaud has created a map "Bon plan Bordeaux"
    When Pepito tries to add a marker on "Bon plan Bordeaux" map
    Then Pepito gets the error "You're not allowed to edit the map 'Bon plan Bordeaux'"

#Rule: Cartographer can delete markers from his maps

  Scenario: A cartographer adds a marker on his map
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bon plan Nantes" with a marker "Bubar"
    When Pepito deletes "Bubar" from "Bon plan Nantes"
    Then the marker "Bubar" has been delete from "Bon plan Nantes"

  Scenario: A cartographer cannot delete a marker from someone else's map
    Given the following cartographer "Pepito, Arnaud"
    And Arnaud has created a map "Bon plan Bordeaux" with a marker "Golden Apple"
    When Pepito tries to delete "Golden Apple" from "Bon plan Bordeaux"
    Then Pepito gets the error "You're not allowed to edit the map 'Bon plan Bordeaux'"
