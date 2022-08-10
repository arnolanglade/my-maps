Feature: Map gallery
  In order to gather all pictures related to a map
  As cartographer
  I need to add assets to the map gallery

### Add a assets to the map gallery

  Scenario: A cartographer adds an asset to the map gallery
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" without any assets
    When Pepito adds an asset to the map "Bons plans sur Nantes"
    Then the gallery of "Bons plans sur Nantes" has a new asset

  Scenario: Only premium cartographers can add asset to galleries
    Given a cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" without any assets
    When Pepito adds an asset to the map "Bons plans sur Nantes"
    Then Pepito gets the error because he is not a premium cartographer

  Scenario: A cartographer can't add any asset on someone else's map gallery
    Given the following premium cartographers "Pepito, Arnaud"
    And a map "Bons plans sur Nantes" created by "Pepito" without any assets
    When Arnaud tries to adds an asset to the map "Bons plans sur Nantes"
    Then Pepito gets the error "You're not allowed to edit the map 'Bons plans sur Nantes'"

### Add a assets to the marker gallery

  Scenario: An asset is added to the map gallery before being associated to the marker
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" with a marker "Bubar" without any assets
    When Pepito adds an asset to the marker "Bubar" on "Bons plans sur Nantes"
    Then the marker "Bubar" on "Bons plans sur Nantes" has a new asset

  Scenario: Only premium cartographers can add asset to galleries
    Given a cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" with a marker "Bubar" without any assets
    When Pepito adds an asset to the marker "Bubar" on "Bons plans sur Nantes"
    Then Pepito gets the error because he is not a premium cartographer

  Scenario: A cartographer can't add any asset on someone else's marker gallery
    Given the following premium cartographers "Pepito, Arnaud"
    And a map "Bons plans sur Nantes" created by "Pepito" with a marker "Bubar" without any assets
    When Arnaud tries to add an asset to the marker "Bubar" on "Bons plans sur Nantes"
    Then Pepito gets the error "You're not allowed to edit the map 'Bons plans sur Nantes'"

### Open a assets

  Scenario: A cartographer opens a photo from the map gallery
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" with a medium "photo.jpeg"
    When Pepito opens "photo.jpeg" from the gallery of "Bons plans sur Nantes" 
    Then "photo.jpeg" is opened

  Scenario: A cartographer opens a photo from the map gallery
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" with a medium "photo.jpeg"
    When Pepito opens "photo2.jpeg" from the gallery of "Bons plans sur Nantes" 
    Then Pepito cannot open the assets

### Open map gallery

  Scenario: A cartographer opens a map gallery
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" with the assets "photo.jpeg, another-photo.jpeg, photo2.jpeg"
    When Pepito opens the gallery of "Bons plans sur Nantes" 
    Then the gallery of "Bons plans sur Nantes" has the assets "photo.jpeg, another-photo.jpeg, photo2.jpeg"

  Scenario: A cartographer opens an empty map gallery
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" without any assets
    When Pepito opens the gallery of "Bons plans sur Nantes" 
    Then the gallery of "Bons plans sur Nantes" is empty

  Scenario: A cartographer opens a map gallery to associate asset to a marker
    Given a premium cartographer Pepito
    And a map "Bons plans sur Nantes" created by "Pepito"
    And the map "Bons plans sur Nantes" has a gallery with the following assets "photo.jpeg, another-photo.jpeg, photo2.jpeg"
    And the map "Bons plans sur Nantes" a marker "Bubar"
    And the marker "Bubar" on "Bons plans sur Nantes" has a gallery with the following assets "photo.jpeg"
    When "Pepito" opens the gallery of "Bons plans sur Nantes" for the marker "Bubar"
    Then the map gallery of "Bons plans sur Nantes" has the assets "photo.jpeg, another-photo.jpeg, photo2.jpeg"
    And the marker gallery of "Bubar" has the assets "photo.jpeg"