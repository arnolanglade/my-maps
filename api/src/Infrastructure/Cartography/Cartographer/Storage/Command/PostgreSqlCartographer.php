<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Cartographer\Storage\Command;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\UnknownCartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Libraries\MessageBus\Command\EventBus;

class PostgreSqlCartographer implements Cartographers
{
    private Connection $connection;
    private EventBus $eventBus;

    public function __construct(Connection $connection, EventBus $eventBus)
    {
        $this->connection = $connection;
        $this->eventBus = $eventBus;
    }

    public function get(Username $username): Cartographer
    {
        $statement = $this->executeQuery(
            'SELECT username, email, "isAdmin" FROM cartographer WHERE username = :username',
            ['username' => (string) $username]
        );

        if (false === $cartographer = $statement->fetchAssociative()) {
            throw UnknownCartographer::withUsername($username);
        }

        /* @phpstan-ignore-next-line */
        return Cartographer::fromState($cartographer);
    }

    public function add(Cartographer $cartographer): void
    {
        $this->executeQuery(
            'INSERT INTO cartographer (username, email, "isAdmin") VALUES (:username, :email, :isAdmin)',
            $cartographer->toState()
        );

        foreach ($cartographer->recordedMessages() as $event) {
            $this->eventBus->handle($event);
        }
    }

    /**
     * @param array<string, string|null> $data
     */
    private function executeQuery(string $sql, array $data): Result
    {
        try {
            /* @phpstan-ignore-next-line */
            return $this->connection->executeQuery($sql, $data);
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }
    }
}
