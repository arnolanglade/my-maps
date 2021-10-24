Feature: Category management
  In order change category icon
  As a administrator
  I need to edit category

### Change marker category icon

  Scenario: An administrator can change the category icon
    Given an administrator "arn0"
    And the following categories "bar, restaurant, concert-hall"
    When arn0 changes the icon of "concert-hall" to "music"
    Then the icon of "concert-hall" is "music"

  Scenario: Cartographer cannot edit categories
    Given a cartographer "Pepito"
    And the following categories "bar, restaurant, concert-hall"
    When Pepito tries to change the icon of "concert-hall" to "music"
    Then Pepito gets the error "Only administrator can perform this action"

### Ask for all marker categories

  Scenario: Cartographer asks for all categories (to add them on a marker)
    Given a cartographer "Pepito"
    And the following categories "bar, restaurant, music"
    When Petito asks for all categories
    Then Petito gets the categories "bar, restaurant, music"