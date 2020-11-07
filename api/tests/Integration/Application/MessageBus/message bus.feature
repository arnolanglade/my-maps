Feature: Message bus
  In order to dispatch message
  As a developer
  I want message bus well configured

  Scenario: The command bus dispatches a command to the right handler
    When a command is sent to the command bus
    Then an event is dispatched to the event bus

  Scenario: The command bus checks if the command is valid before handling it
    When an incorrect command is sent to the command bus
    Then the message is not handled

  Scenario: The query bus dispatches a query to the right handler
    When a query is sent to the query bus
    Then the query bus returns expected information

  Scenario: The command bus wraps the command handling into a transaction
    Given a database with tables created
    When a command which writes data in several tables is badly handled
    Then all inserted data are rollback