Feature: Map gallery
  In order to gather all pictures related to a map
  As cartographer
  I need to add media to the map gallery

### Add a media

  Scenario: A cartographer adds a photo to the map gallery
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" without any media
    When Pepito adds a photo to the map "Bons plans sur Nantes" 
    Then the gallery of "Bons plans sur Nantes" has a new photo

### Open a media

  Scenario: A cartographer opens a photo from the map gallery
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" with a medium "photo.jpeg"
    When Pepito opens "photo.jpeg" from the gallery of "Bons plans sur Nantes" 
    Then "photo.jpeg" is opened

  Scenario: A cartographer opens a photo from the map gallery
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" with a medium "photo.jpeg"
    When Pepito opens "photo2.jpeg" from the gallery of "Bons plans sur Nantes" 
    Then Pepito cannot open the media

### Open map gallery

  Scenario: A cartographer opens a map gallery
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" with the media "photo.jpeg, another-photo.jpeg, photo2.jpeg"
    When Pepito opens the gallery of "Bons plans sur Nantes" 
    Then the gallery of "Bons plans sur Nantes" has the media "photo.jpeg, another-photo.jpeg, photo2.jpeg"

  Scenario: A cartographer opens an empty map gallery
    Given a premium cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" without any media
    When Pepito opens the gallery of "Bons plans sur Nantes" 
    Then the gallery of "Bons plans sur Nantes" is empty
