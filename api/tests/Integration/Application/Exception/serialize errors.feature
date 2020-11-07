Feature: Serialize Error
  In order to give feedback to the users
  As a developer
  I need to serialize them before sending them to the frontend 

  @in_memory
  Scenario: Serialize validation errors
    When a bab http exception is thrown
    Then the application serialize validation errors
