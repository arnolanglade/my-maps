<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\MessageBus;

use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Tests\Integration\Application\MessageBus\Dummies\Command\DatabaseTransactionCommand;
use MyMaps\Infrastructure\Application\Exception\InvalidFormException;
use MyMaps\Tests\Integration\Application\MessageBus\Dummies\Event\DummySubscriber;
use Behat\Behat\Context\Context;
use MyMaps\Tests\Integration\Application\MessageBus\Dummies\Command\DummyCommand;
use Doctrine\DBAL\Connection;
use Symfony\Component\Messenger\Exception\HandlerFailedException;

final class CommandBusTest implements Context
{
    private bool $validationFailed = false;
    private \MyMaps\Libraries\MessageBus\Command\CommandBus $commandBus;
    private DummySubscriber $dummySubscriber;
    private ?Connection $connection;

    public function __construct(
        CommandBus $commandBus,
        DummySubscriber $dummySubscriber,
        Connection $connection = null
    ) {
        $this->commandBus = $commandBus;
        $this->dummySubscriber = $dummySubscriber;
        $this->connection = $connection;
    }

    /**
     * @When a command is sent to the command bus
     */
    public function sendACommand(): void
    {
        $this->commandBus->handle(new DummyCommand('Plop'));
    }

    /**
     * @When an incorrect command is sent to the command bus
     */
    public function iSendAnIncorrectCommandToTheBus(): void
    {
        try {
            $this->commandBus->handle(new DummyCommand());
        } catch (InvalidFormException $commandException) {
            $this->validationFailed = true;
        }
    }

    /**
     * @Then the message is not handled
     */
    public function commandShouldThrowAnException(): void
    {
        if (!$this->validationFailed) {
            throw new \Exception('The message should not be handled because it is invalid');
        }
    }

    /**
     * @Then an event is dispatched to the event bus
     */
    public function commandIsHandled(): void
    {
        if (!$this->dummySubscriber->eventHasBeenSuccessfullyDispatch()) {
            throw new \Exception('The event was not handled');
        }
    }

    /**
     * @Given a database with tables created
     */
    public function aSqlDatabaseWithTables()
    {
        // Make sure tables does not exist and will be empties.
        $this->connection->executeQuery('DROP TABLE IF EXISTS table_1');
        $this->connection->executeQuery('DROP TABLE IF EXISTS table_2');

        $sql = <<<SQL
        CREATE TABLE table_1 (
            id uuid PRIMARY KEY
        );
        SQL;
        $this->connection->executeQuery($sql);

        $sql = <<<SQL
        CREATE TABLE table_2 (
            id uuid PRIMARY KEY
        );
        SQL;
        $this->connection->executeQuery($sql);
    }

    /**
     * @When a command which writes data in several tables is badly handled
     */
    public function aCommandWhichWritesDataInSeveralTablesIsBadlyHandled()
    {
        $success = true;
        try {
            $this->commandBus->handle(new DatabaseTransactionCommand());
        } catch (HandlerFailedException $e) {
            $success = false;
        } finally {
            if ($success) {
                throw new \Exception('The command handling does not fail');
            }
        }
    }

    /**
     * @Then all inserted data are rollback
     */
    public function allInsertedDataAreRollback()
    {
        $toto = $this->connection->fetchArray("SELECT * FROM table_1");
        if (0 !== $this->connection->fetchColumn("SELECT count(id) FROM table_1")) {
            throw new \Exception('All inserted data are not rollback');
        }

        if (0 !== $this->connection->fetchColumn("SELECT count(id) FROM table_2")) {
            throw new \Exception('All inserted data are not rollback');
        }
    }
}
