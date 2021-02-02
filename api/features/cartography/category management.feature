Feature: Category management
  In order change category icon
  As a administrator
  I need to edit category

  Scenario: An administrator can change the category icon
    Given an administrator "arn0"
    And the following categories "bar, restaurant, concert-hall"
    When arn0 change the icon of "concert-hall" to "music"
    Then the icon of "concert-hall" is "music"