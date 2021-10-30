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

  Scenario: Cartographer gets only marker categories with an icon
    Given a cartographer "Pepito"
    And the following categories "music" without any icon
    And the following categories "bar, restaurant" with an icon
    When Petito asks for all categories
    Then Petito gets the categories "bar, restaurant"

### Get all marker category data grid rows

  Scenario: Only cartographers who are administrator can list all marker categories
    Given an administrator "arn0"
    And the following categories "music" without any icon
    And the following categories "bar, restaurant" with an icon
    When arn0 get all marker category data grid rows
    Then arn0 gets the categories "bar, music, restaurant"

  Scenario: A single cartographer cannot list all marker categories
    Given a cartographer "Pepito"
    And the following categories "bar, restaurant" with an icon
    When Pepito get all marker category data grid rows
    Then Pepito does not get any marker categories