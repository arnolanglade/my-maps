Feature: Media gallery
  In order to keep my memories
  As cartographer
  I need to add media to the map gallery

  Scenario: A cartographer add a photo to the map gallery
    Given a cartographer "Pepito"
    And a map "Bons plans sur Nantes" created by "Pepito" without any media
    When Pepito adds a photo to the map "Bons plans sur Nantes" 
    Then the gallery of the map "Bons plans sur Nantes" has a new photo

