<?php

declare(strict_types=1);

namespace MyMaps\Tests;

use Behat\Behat\Context\Context;
use Doctrine\DBAL\Connection;

final class PurgeStorageContext implements Context
{
    private Connection $connection;

    public function __construct(Connection $connection)
    {
        $this->connection = $connection;
    }

    /**
     * @BeforeScenario
     */
    public function clearData(): void
    {
        $schemaManager = $this->connection->getSchemaManager();
        $tables = $schemaManager->listTables();

        foreach ($tables as $table) {
            $this->connection->executeQuery(
                "TRUNCATE TABLE \"{$table->getName()}\""
            );
        }
    }
}
