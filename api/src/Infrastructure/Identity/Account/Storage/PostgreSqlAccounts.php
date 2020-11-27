<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Account\Storage;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Identity\Command\Account\Account;
use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Command\Account\UnknownAccount;
use MyMaps\Domain\Identity\Command\Account\Username;
use MyMaps\Libraries\MessageBus\Command\EventBus;

class PostgreSqlAccounts implements Accounts
{
    private Connection $connection;
    private EventBus $eventBus;

    public function __construct(Connection $connection, EventBus $eventBus)
    {
        $this->connection = $connection;
        $this->eventBus = $eventBus;
    }

    public function getByEmail(Email $email): Account
    {
        $statement = $this->executeQuery(
            'SELECT "accountId", username, email, password, "renewalPasswordToken" FROM account WHERE email = :email',
            ['email' => (string) $email]
        );

        if (false === $account = $statement->fetchAssociative()) {
            throw UnknownAccount::withEmail($email);
        }

        /* @phpstan-ignore-next-line */
        return Account::fromState($account);
    }

    public function getByToken(RenewalPasswordToken $token): Account
    {
        $statement = $this->executeQuery(
            'SELECT "accountId", username, email, password, "renewalPasswordToken" FROM account WHERE "renewalPasswordToken" = :renewalPasswordToken',
            ['renewalPasswordToken' => (string) $token]
        );

        if (false === $account = $statement->fetchAssociative()) {
            throw new UnknownAccount('');
        }

        /* @phpstan-ignore-next-line */
        return Account::fromState($account);
    }

    public function getByUsername(Username $username): Account
    {
        $statement = $this->executeQuery(
            'SELECT "accountId", username, email, password, "renewalPasswordToken" FROM account WHERE username = :username',
            ['username' => (string) $username]
        );

        if (false === $account = $statement->fetchAssociative()) {
            throw UnknownAccount::withUsername($username);
        }

        /* @phpstan-ignore-next-line */
        return Account::fromState($account);
    }

    public function add(Account $account): void
    {
        try {
            $this->getByUsername($account->username());

            $this->executeQuery(
                'UPDATE account SET password = :password, "renewalPasswordToken" = :renewalPasswordToken WHERE email = :email',
                $account->toState('email', 'password', 'renewalPasswordToken')
            );
        } catch (UnknownAccount $e) {
            $this->executeQuery(
                'INSERT INTO account ("accountId", username, email, password, "renewalPasswordToken") VALUES (:accountId, :username, :email, :password, :renewalPasswordToken)',
                $account->toState('accountId', 'username', 'email', 'password', 'renewalPasswordToken')
            );
        }

        foreach ($account->recordedMessages() as $event) {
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
