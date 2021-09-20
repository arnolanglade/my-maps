Feature: Media gallery
  In order to keep my memories
  As cartographer
  I need to add media to the map gallery

  Scenario: A cartographer adds a photo to the map gallery
    Given a cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" without any media
    When Pepito adds a photo to the map "Bons plans sur Nantes" 
    Then the gallery of the map "Bons plans sur Nantes" has a new photo

  Scenario: A cartographer opens a photo from the map gallery
    Given a cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" with a media "photo.jpeg"
    When Pepito opens a "photo.jpeg" from the "Bons plans sur Nantes" gallery 
    Then Pepito has the "photo.jpeg"
