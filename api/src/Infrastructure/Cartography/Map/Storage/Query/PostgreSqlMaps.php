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
    public function __construct(
        private Connection $connection
    ) {
    }

    public function get(string $mapId, string $cartographer): ReadModel
    {
        try {
            $sql = <<<SQL
                SELECT 
                    map."mapId", 
                    map.owner, 
                    map.name, 
                    map.description, 
                    map."accessibleThroughLink", 
                    array_to_json(map."cartographersAllowedToEditMap") AS "cartographersAllowedToEditMap",
                    map.owner,
                    map.tag,
                    COALESCE(
                        json_agg(
                            json_build_object(
                                'markerId', marker."markerId",
                                'mapboxId', marker."mapboxId",
                                'categories', marker."categories",
                                'address', marker."address",
                                'description', marker."description",
                                'link', marker."link",
                                'name', marker."name",
                                'longitude', marker."longitude",
                                'latitude', marker."latitude",
                                'categoryOrder', marker.categories,
                                'categories', markerCategories.category,
                                'hideOnMapAccessibleThroughLink', marker."hideOnMapAccessibleThroughLink",
                                'addedAt', marker."addedAt"
                            ) ORDER BY marker."name"
                        ) FILTER (WHERE marker."markerId" IS NOT NULL AND (marker."hideOnMapAccessibleThroughLink" = false AND map."accessibleThroughLink" = true OR map."accessibleThroughLink" = false)), 
                        '[]'
                    ) AS markers,
                    (
                        SELECT json_agg( 
                            json_build_object(
                                'code', category.code, 
                                'icon', category.icon
                            )
                        )
                        FROM (
                            SELECT distinct unnest(marker.categories) as code
                            FROM map
                            LEFT JOIN marker ON map."mapId" = marker."mapId"
                            WHERE map."mapId" = :mapId
                        ) as "mapMarkerCategories"
                        INNER JOIN category ON "mapMarkerCategories".code = category.code
                   ) as "markerCategories"
                FROM map
                LEFT JOIN marker ON map."mapId" = marker."mapId"
                LEFT JOIN (
                    SELECT 
                           "markerId", 
                           COALESCE(
                               json_agg(category) FILTER (WHERE category.code IS NOT NULL), 
                               '[]'
                           ) AS category
                    FROM marker
                    LEFT JOIN category ON category.code = ANY(marker.categories)
                    GROUP BY "markerId"
                ) AS markerCategories ON marker."markerId" = markerCategories."markerId"
                WHERE map."mapId" = :mapId
                AND (owner = :cartographer OR :cartographer = ANY(map."cartographersAllowedToEditMap") OR map."accessibleThroughLink")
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
                $sql = <<<SQL
                    SELECT 
                           "mapId", 
                           name, 
                           description, 
                           array_to_json("cartographersAllowedToEditMap") AS "cartographersAllowedToEditMap", 
                           null as markers,
                           owner,
                           tag,
                           "accessibleThroughLink",
                            null as "markerCategories"
                    FROM map 
                    WHERE owner = :cartographer OR :cartographer = ANY("cartographersAllowedToEditMap")
                    ORDER BY name ASC 
SQL;

                /* @phpstan-ignore-next-line */
                $statement = $this->connection->executeQuery(
                    $sql,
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
