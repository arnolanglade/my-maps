Feature: Map edition
  In order to remember places I have been
  As a cartographer
  I need to be able mark them on maps

#Rule: Map creation - Superficial validation

  Scenario: Pepito cannot create a map if the given name is empty
    When Pepito tries to create a map with an empty name
    Then Pepito gets the error "The name of the map should not be empty"

#Rule: Only registered cartographers can create map

  Scenario: Pepito creates a map
    Given the following cartographers "Pepito, Arnaud"
    When Pepito creates a map "Bons plan sur Nantes" shared with "Arnaud"
    Then The map "Bons plan sur Nantes" has been created by Pepito

  Scenario: People needs to be registered as cartographer to create a map
    When Someone tries to create a map "Bons plan sur Nantes"
    Then the error "You need to be registered to create a map" is raised

#Rule: Cartographer can see his maps and those ones shared with him

  Scenario: The cartographer's map list contains the maps he owns and the maps he is allowed to edit
    Given the following cartographers "Pepito, Arnaud, Billy"
    And Pepito has created a map "Bons plans Nantes"
    And Arnaud has created a map "Bons plans Bordeaux" shared with "Pepito"
    And Billy has created a map "Bons plans Pau"
    When Pepito gets his maps
    Then Pepito only gets the map "Bons plans Nantes, Bons plans Bordeaux"
    But Pepito cannot see the map "Bons plans Pau"

  Scenario: Cartographer can opens his maps he owns
    Given the following cartographers "Pepito"
    And Pepito has created a map "Bons plans Nantes"
    When Pepito opens the map "Bons plans Nantes"
    Then Pepito gets the map "Bons plans Nantes"

  Scenario: Cartographer can opens his maps he is allowed to edit
    Given the following cartographers "Pepito, Arnaud"
    And Pepito has created a map "Bons plans Nantes" shared with "Arnaud"
    When Arnaud opens the map "Bons plans Nantes"
    Then Pepito gets the map "Bons plans Nantes"

  Scenario: Cartographer cannot open someone else's map if he is not allowed to edit it
    Given the following cartographers "Pepito, Arnaud"
    And Pepito has created a map "Bons plans Nantes"
    When Arnaud opens the map "Bons plans Nantes"
    Then Arnaud cannot open the map "Bons plans Nantes"

#Rule: Add marker - Superficial validation

  Scenario: Pepito cannot add marker on unknown map
    When Pepito wants to add marker on unknown map
    Then Pepito gets the error "The map does not exist"

  Scenario: Pepito cannot add marker with an invalid location
    When Pepito wants to add marker with an invalid location
    Then Pepito gets the error "The marker location is invalid"

  Scenario: Pepito cannot add marker if the marker have been already added to the map
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bons plans Nantes" with a marker "Bubar"
    When Pepito tries to add again the marker "Bubar" on the map "Bons plans Nantes"
    Then Pepito gets the error "The marker have been already added to the map"

#Rule: Add marker - Unknown categories are created during marker addition

  Scenario: When a cartographer add a maker unknown categories are created
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bons plans Nantes"
    When Pepito adds a marker "Bubar" on the map "Bons plans Nantes" with unknown categories "bar, pub"
    Then the categories "bar, pub" is created

#Rule: Add marker - Map owner and allowed cartographers can add markers on maps

  Scenario: A cartographer adds a marker on his map
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bons plans Nantes"
    When Pepito adds a marker "Bubar" on the map "Bons plans Nantes"
    Then the marker "Bubar" has been added to "Bons plans Nantes"

  Scenario: A cartographer can add a marker on someone else's map if map owner allows him to edit the map
    Given the following cartographer "Pepito, Arnaud"
    And Pepito has created a map "Bons plans Bordeaux" shared with "Arnaud"
    When Arnaud adds a marker "Golden apple" on the map "Bons plans Bordeaux"
    Then the marker "Golden apple" has been added to "Bons plans Bordeaux"

  Scenario: A cartographer can't add a marker on someone else's map
    Given the following cartographer "Pepito, Arnaud"
    And Pepito has created a map "Bons plans Bordeaux"
    When Arnaud tries to add a marker on "Bons plans Bordeaux" map
    Then Pepito gets the error "You're not allowed to edit the map 'Bons plans Bordeaux'"

#Rule: Edit marker - Superficial validation

  Scenario: Pepito cannot edit a marker on unknown map
    When Pepito tries to edit a marker on unknown map
    Then Pepito gets the error "The map does not exist"

  Scenario: Pepito cannot edit a marker if the marker does not exist
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bons plans Nantes"
    When Pepito tries to edit an unknown marker on the map "Bons plans Nantes"
    Then Pepito gets the error "The marker does not exist"

  Scenario: Pepito cannot edit a marker with an invalid location
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bons plans Nantes" with a marker "Bubar"
    When Pepito tries to edit a marker "Bubar" on the map "Bons plans Nantes" with an invalid location
    Then Pepito gets the error "The marker location is invalid"

#Rule: Edit marker - Unknown categories are created during marker edition

  Scenario: When a cartographer edit a maker unknown categories are created
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bons plans Nantes" with a marker "Bubar"
    When Pepito edits a marker "Bubar" on the map "Bons plans Nantes" with unknown categories "bar, pub"
    Then the categories "bar, pub" are created

#Rule: Edit marker - Map owner and allowed cartographers can edit markers on maps

  Scenario: A cartographer edits a marker on his map
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bons plans Nantes" with a marker "Bubar"
    When Pepito edits the marker "Bubar" on the map "Bons plans Nantes" with new properties
    Then the marker "Bubar" on "Bons plans Nantes" has been edited with those properties

  Scenario: A cartographer can edit a marker on someone else's map if map owner allows him to edit the map
    Given the following cartographer "Pepito, Arnaud"
    And Pepito has created a map "Bons plans Bordeaux" shared with "Arnaud" with a marker "Golden apple"
    When Arnaud edits the marker "Golden apple" on the map "Bons plans Bordeaux" with new properties
    Then the marker "Golden apple" on "Bons plans Bordeaux" has been edited with those properties

  Scenario: A cartographer can't edit a marker on someone else's map
    Given the following cartographer "Pepito, Arnaud"
    And Pepito has created a map "Bons plans Bordeaux" with a marker "Bubar"
    When Arnaud tries to edit "Bubar" on "Bons plans Bordeaux" map
    Then Pepito gets the error "You're not allowed to edit the map 'Bons plans Bordeaux'"

#Rule: Delete marker - Map owner and allowed cartographers can delete markers on maps

  Scenario: A cartographer deletes a marker on his map
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bons plans Nantes" with a marker "Bubar"
    When Pepito deletes "Bubar" from "Bons plans Nantes"
    Then the marker "Bubar" has been delete from "Bons plans Nantes"

  Scenario: A cartographer can delete a marker on someone else's map if map owner allows him to edit the map
    Given the following cartographer "Pepito, Arnaud"
    And Arnaud has created a map "Bons plans Bordeaux" shared with "Pepito" with a marker "Golden apple"
    When Pepito deletes "Golden apple" from "Bons plans Bordeaux"
    Then the marker "Golden apple" has been delete from "Bons plans Bordeaux"

  Scenario: A cartographer cannot delete a marker from someone else's map
    Given the following cartographer "Pepito, Arnaud"
    And Arnaud has created a map "Bons plans Bordeaux" with a marker "Golden Apple"
    When Pepito tries to delete "Golden Apple" from "Bons plans Bordeaux"
    Then Pepito gets the error "You're not allowed to edit the map 'Bons plans Bordeaux'"

#Rule: Map edition - Superficial validation

  Scenario: Pepito cannot edit a map if the given name is empty
    Given the following cartographer "Pepito"
    And Pepito has created a map "Bon plan Bordeaux"
    When Pepito tries to edit "Bon plan Bordeaux" with an empty name
    Then Pepito gets the error "The name of the map should not be empty"

#Rule: Map edition - Map owner and allowed cartographers can delete markers on maps

  Scenario: A cartographer can edits his maps
    Given the following cartographer "Pepito, Arnaud"
    And Pepito has created a map "Bon plan Nantes"
    When Pepito edits "Bon plan Nantes" with the new properties
    Then The map "Bon plan Nantes" has been edited

  Scenario: A cartographer can edit a map if map owner allows him to edit the map
    Given the following cartographer "Pepito, Arnaud"
    And Pepito has created a map "Bon plan Nantes" shared with "Arnaud"
    When Arnaud edits "Bon plan Nantes" with the new properties
    Then The map "Bon plan Nantes" has been edited

  Scenario: A cartographer cannot edit a map from someone else's
    Given the following cartographer "Pepito, Arnaud"
    And Arnaud has created a map "Bons plans Bordeaux"
    When Pepito tries to edit "Bons plans Bordeaux"
    Then Pepito gets the error "You're not allowed to edit the map 'Bons plans Bordeaux'"

#Rule: Cartographer can ask for all categories (to add them on a marker)

  Scenario: A cartographer get marker categories
    Given the following cartographer "Pepito"
    And the following categories "bar, restaurant, music"
    When Petito asks for all categories
    Then Petito gets the categories "bar, restaurant, music"