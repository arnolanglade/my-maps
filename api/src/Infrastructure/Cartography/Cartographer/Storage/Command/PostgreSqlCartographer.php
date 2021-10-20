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
    public function __construct(
        private Connection $connection,
        private EventBus $eventBus
    ) {
    }

    public function get(Username $username): Cartographer
    {
        $statement = $this->executeQuery(
            'SELECT username, email, "isAdmin", "isPremium" FROM cartographer WHERE username = :username',
            ['username' => (string) $username],
            [
                'isAdmin' => \PDO::PARAM_BOOL,
                'isPremium' => \PDO::PARAM_BOOL,
            ]
        );

        if (false === $cartographer = $statement->fetchAssociative()) {
            throw UnknownCartographer::withUsername($username);
        }

        /* @phpstan-ignore-next-line */
        return Cartographer::fromState($cartographer);
    }

    public function add(Cartographer $cartographer): void
    {
        $this->executeQuery(<<<SQL
            INSERT INTO cartographer (username, email, "isAdmin", "isPremium") 
            VALUES (:username, :email, :isAdmin, :isPremium)
            ON CONFLICT (username)
            DO UPDATE SET 
                "isAdmin" = :isAdmin,
                "isPremium" = :isPremium
            SQL,
            $cartographer->toState(),
            [
                'isAdmin' => \PDO::PARAM_BOOL,
                'isPremium' => \PDO::PARAM_BOOL,
            ]
        );

        foreach ($cartographer->recordedMessages() as $event) {
            $this->eventBus->handle($event);
        }
    }

    /**
     * @param array<string, string|null> $data
     * @param array<string, int>         $types
     */
    private function executeQuery(string $sql, array $data, array $types = []): Result
    {
        try {
            return $this->connection->executeQuery($sql, $data, $types);
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }
    }
}
