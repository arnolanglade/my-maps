<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\MessageBus\Dummies\Command;

use Doctrine\DBAL\Connection;
use Ramsey\Uuid\Uuid;

final class DatabaseTransactionHandler
{
    private Connection $connection;

    public function __construct(Connection $connection)
    {
        $this->connection = $connection;
    }

    public function __invoke(DatabaseTransactionCommand $command): void
    {
        $this->connection->executeQuery(
            "INSERT INTO table_1 (id) VALUES (:id)",
            [
                'id' => '4bebcb33-0fdc-443e-8f2c-47af0c448c97',
            ]
        );

        $this->connection->executeQuery(
            "INSERT INTO table_2 (id) VALUES (:id)",
            [
                'id' => '3e59d00f-3ab7-4946-a798-3c036a5d0ba6',
            ]
        );

        $this->connection->executeQuery(
            "INSERT INTO table_2 (id) VALUES (:id)",
            [
                'id' => 'd63a4ac9-2df3-433e-a4c6-5d292ac1d4d2',
            ]
        );

        throw new \Exception();
    }
}
