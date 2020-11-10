<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Account\Storage;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Identity\Write\Account\Account;
use MyMaps\Domain\Identity\Write\Account\Accounts;
use MyMaps\Domain\Identity\Write\Account\UnknownAccount;
use MyMaps\Domain\Identity\Write\Account\Username;

class PostgreSqlAccounts implements Accounts
{
    private Connection $connection;

    public function __construct(Connection $connection)
    {
        $this->connection = $connection;
    }

    public function getByUsername(Username $username): Account
    {
        $statement = $this->executeQuery(
            'SELECT "accountId", username, email, password FROM account WHERE username = :username',
            ['username' => (string) $username]
        );

        if (false === $account = $statement->fetchAssociative()) {
            throw UnknownAccount::withId($username);
        }

        return Account::fromState($account);
    }

    public function add(Account $account): void
    {
        try {
            $this->getByUsername($account->username());

            $this->executeQuery(
                'UPDATE account SET password = :password WHERE email = :email',
                $account->toState('email', 'password')
            );
        } catch (UnknownAccount $e) {
            $this->executeQuery(
                'INSERT INTO account ("accountId", username, email, password) VALUES (:accountId, :username, :email, :password)',
                $account->toState('accountId', 'username', 'email', 'password')
            );
        }
    }

    /**
     * @param array<string, string> $data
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
