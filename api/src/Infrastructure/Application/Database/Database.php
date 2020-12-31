<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Database;

use Doctrine\DBAL\Connection;

final class Database
{
    private Connection $connection;

    public function __construct(Connection $connection)
    {
        $this->connection = $connection;
    }

    public function truncateAllTables(): void
    {
        $schemaManager = $this->connection->getSchemaManager();
        $tables = $schemaManager->listTables();

        foreach ($tables as $table) {
            $this->connection->executeQuery(
                "TRUNCATE TABLE \"{$table->getName()}\" CASCADE"
            );
        }
    }
}
