<?php

declare(strict_types=1);

namespace MyMaps\Tests;

use Behat\Behat\Context\Context;
use Doctrine\DBAL\Connection;
use MyMaps\Infrastructure\Application\Database\Database;

final class PurgeStorageContext implements Context
{
    private Database $database;

    public function __construct(Database $database)
    {
        $this->database = $database;
    }

    /**
     * @BeforeScenario
     */
    public function clearData(): void
    {
        $this->database->truncateAllTables();
    }
}
