<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\Storage;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Map\Maps;
use MyMaps\Libraries\MessageBus\MessageBus;

class PostgreSqlMaps implements Maps
{
    private Connection $connection;
    private MessageBus $eventBus;

    public function __construct(Connection $connection, MessageBus $eventBus)
    {
        $this->connection = $connection;
        $this->eventBus = $eventBus;
    }

    public function get($mapName)
    {
        throw new \LogicException();
    }

    public function add($map): void
    {
        throw new \LogicException();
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
