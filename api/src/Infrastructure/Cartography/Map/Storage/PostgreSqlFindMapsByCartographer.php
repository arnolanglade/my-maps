<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\Storage;

use Doctrine\DBAL\Driver\Connection;
use MyMaps\Domain\Cartography\Query\Map\FindMapsByCartographer;
use MyMaps\Domain\Cartography\Query\Map\Map;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

class PostgreSqlFindMapsByCartographer implements FindMapsByCartographer
{
    private Connection $connection;

    public function __construct(Connection $connection)
    {
        $this->connection = $connection;
    }

    public function __invoke(string $cartographer): ReadModel
    {
        $result = $this->executeQuery(
            'SELECT "mapId", name FROM map WHERE cartographer = :cartographer',
            ['cartographer' => (string) $cartographer]
        );

        return new SetOfReadModel($result);
    }

    /**
     * @param array<string, string|null> $data
     *
     * @return \Generator<ReadModel>
     */
    private function executeQuery(string $sql, array $data): \Generator
    {
        try {
            /* @phpstan-ignore-next-line */
            $statement = $this->connection->executeQuery($sql, $data);

            while ($map = $statement->fetchAssociative()) {
                yield Map::fromState($map);
            }
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }
    }
}
