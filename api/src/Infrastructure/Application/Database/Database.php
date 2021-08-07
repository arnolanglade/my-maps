<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Database;

use Doctrine\DBAL\Connection;

final class Database
{
    public function __construct(private Connection $connection)
    {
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
