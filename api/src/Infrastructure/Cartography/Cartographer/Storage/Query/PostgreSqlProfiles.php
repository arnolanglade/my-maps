<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Cartographer\Storage\Query;

use Doctrine\DBAL\Driver\Connection;
use MyMaps\Domain\Cartography\Query\Cartographer\Profile\Profile;
use MyMaps\Domain\Cartography\Query\Cartographer\Profile\UnknownProfile;
use MyMaps\Domain\Cartography\Query\Cartographer\Profile\Profiles;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

class PostgreSqlProfiles implements Profiles
{
    private Connection $connection;

    public function __construct(Connection $connection)
    {
        $this->connection = $connection;
    }

    public function get(string $username): ReadModel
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
}
