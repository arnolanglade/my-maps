<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Cartographer\Storage;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Cartographer\UnknownCartographer;
use MyMaps\Domain\Identity\Write\Account\Account;
use MyMaps\Domain\Identity\Write\Account\Accounts;
use MyMaps\Domain\Identity\Write\Account\Email;
use MyMaps\Domain\Identity\Write\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Write\Account\UnknownAccount;
use MyMaps\Domain\Identity\Write\Account\Username;
use MyMaps\Libraries\MessageBus\MessageBus;
use Symfony\Component\Security\Core\User\User;

class PostgreSqlCartographer implements Cartographers
{
    private Connection $connection;
    private MessageBus $eventBus;

    public function __construct(Connection $connection, MessageBus $eventBus)
    {
        $this->connection = $connection;
        $this->eventBus = $eventBus;
    }

    public function get(Username $username)
    {
        $statement = $this->executeQuery(
            'SELECT username, email FROM cartographer WHERE username = :username',
            ['username' => (string) $username]
        );

        if (false === $cartographer = $statement->fetchAssociative()) {
            throw UnknownCartographer::withUsername($username);
        }

        return Cartographer::fromState($cartographer);
    }

    public function add(Cartographer $cartographer): void
    {
        $this->executeQuery(
            'INSERT INTO cartographer (username, email) VALUES (:username, :email)',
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
