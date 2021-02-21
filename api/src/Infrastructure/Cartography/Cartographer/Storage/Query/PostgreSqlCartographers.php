<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Cartographer\Storage\Query;

use Doctrine\DBAL\Driver\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Query\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Query\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Query\Cartographer\Profile;
use MyMaps\Domain\Cartography\Query\Cartographer\UnknownProfile;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

class PostgreSqlCartographers implements Cartographers
{
    private Connection $connection;

    public function __construct(Connection $connection)
    {
        $this->connection = $connection;
    }

    public function openProfile(string $username): ReadModel
    {
        try {
            /* @phpstan-ignore-next-line */
            $statement = $this->connection->executeQuery(
                'SELECT username, email, "isAdmin" FROM cartographer WHERE username = :username',
                ['username' => $username]
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }

        if (false === $profile = $statement->fetchAssociative()) {
            throw UnknownProfile::withUsername($username);
        }

        return Profile::fromState($profile);
    }

    public function all(string $cartographer): SetOfReadModel
    {
        $executeQuery = function (string $cartographer): \Generator {
            try {
                /** @var Result $statement */
                /* @phpstan-ignore-next-line */
                $statement = $this->connection->executeQuery(
                    'SELECT username FROM cartographer WHERE username != :username ORDER BY username ASC',
                    ['username' => $cartographer]
                );

                while ($category = $statement->fetchAssociative()) {
                    /* @phpstan-ignore-next-line */
                    yield Cartographer::fromState($category);
                }
            } catch (\Exception $e) {
                throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
            }
        };

        return new SetOfReadModel($executeQuery($cartographer));
    }
}
