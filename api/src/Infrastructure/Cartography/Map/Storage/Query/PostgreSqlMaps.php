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
            $sql = <<<SQL
                SELECT 
                    map."mapId", 
                    cartographer, 
                    map.name, 
                    COALESCE(json_agg(markers) FILTER (WHERE markers."markerId" IS NOT NULL), '[]') AS markers
                FROM map
                LEFT JOIN (
                    SELECT 
                           marker."markerId", 
                           marker."mapId",
                           marker.icon,
                           marker.latitude,
                           marker.longitude,
                           marker.address,
                           markerCategories.color,
                           markerCategories.categories
                    FROM marker
                    INNER JOIN (
                        SELECT 
                            "markerId", 
                            json_agg(
                                category.code
                            ) AS categories,
                            (array_agg(
                                color
                            ))[1] AS color
                        FROM marker
                        LEFT JOIN category ON category.code = ANY(marker.categories)
                        WHERE "mapId" = :mapId
                        GROUP BY "markerId"
                    ) AS markerCategories ON markerCategories."markerId" = marker."markerId"
                    WHERE "mapId" = :mapId
                ) AS markers ON map."mapId" = markers."mapId"
                WHERE map."mapId" = :mapId
                AND cartographer = :cartographer
                GROUP BY map."mapId"
            SQL;
            /* @phpstan-ignore-next-line */
            $statement = $this->connection->executeQuery($sql, ['mapId' => $mapId, 'cartographer' => $cartographer]);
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
