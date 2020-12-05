<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\Storage\Query;

use Doctrine\DBAL\Driver\Connection;
use MyMaps\Domain\Cartography\Query\Map\Map;
use MyMaps\Domain\Cartography\Query\Map\Maps;
use MyMaps\Domain\Cartography\Query\Map\UnknownMap;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

class PostgreSqlMaps implements Maps
{
    private Connection $connection;

    public function __construct(Connection $connection)
    {
        $this->connection = $connection;
    }

    public function get(string $mapId, string $cartographer): ReadModel
    {
        try {
            /* @phpstan-ignore-next-line */
            $statement = $this->connection->executeQuery(
                'SELECT "mapId", name, markers FROM map WHERE "mapId" = :mapId AND cartographer = :cartographer',
                ['mapId' => $mapId, 'cartographer' => $cartographer]
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }

        if (false === $map = $statement->fetchAssociative()) {
            throw UnknownMap::withId($mapId);
        }

        return Map::fromState($map);
    }

    public function findByCartographer(string $cartographer): ReadModel
    {
        $executeQuery = function (string $cartographer): \Generator {
            try {
                /* @phpstan-ignore-next-line */
                $statement = $this->connection->executeQuery(
                    'SELECT "mapId", name, null as markers FROM map WHERE cartographer = :cartographer',
                    ['cartographer' => $cartographer]
                );

                while ($map = $statement->fetchAssociative()) {
                    yield Map::fromState($map);
                }
            } catch (\Exception $e) {
                throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
            }
        };

        return new SetOfReadModel($executeQuery($cartographer));
    }
}
