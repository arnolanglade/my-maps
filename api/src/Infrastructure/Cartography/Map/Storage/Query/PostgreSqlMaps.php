<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\Storage\Query;

use Doctrine\DBAL\Connection;
use MyMaps\Domain\Cartography\Query\Map\Map;
use MyMaps\Domain\Cartography\Query\Map\Maps;
use MyMaps\Domain\Cartography\Query\Map\UnknownMap;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Routing\RouterInterface;

class PostgreSqlMaps implements Maps
{
    public function __construct(
        private Connection $connection,
        private RouterInterface $router,
    ) {
    }

    public function get(string $mapId, string $cartographer, bool $accessibleThroughLink): ReadModel
    {
        $accessibleThroughLinkSql = '';
        if ($accessibleThroughLink) {
            $accessibleThroughLinkSql = 'AND (marker."hideOnMapAccessibleThroughLink" = false AND map."accessibleThroughLink" = true OR map."accessibleThroughLink" = false)';
        }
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
                    array_to_json(map."markerCategories") AS "markerCategories",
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
                                'categories', array_to_json(marker.categories),
                                'hideOnMapAccessibleThroughLink', marker."hideOnMapAccessibleThroughLink",
                                'addedAt', marker."addedAt",
                                'markerGallery', array_to_json(marker."markerGallery")
                            )
                        ) FILTER (WHERE marker."markerId" IS NOT NULL $accessibleThroughLinkSql), 
                        '[]'
                    ) AS markers
                FROM map
                LEFT JOIN marker ON map."mapId" = marker."mapId"
                WHERE map."mapId" = :mapId
                AND (owner = :cartographer OR :cartographer = ANY(map."cartographersAllowedToEditMap") OR map."accessibleThroughLink")
                GROUP BY map."mapId"
            SQL;
            $statement = $this->connection->executeQuery($sql, ['mapId' => $mapId, 'cartographer' => $cartographer]);
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }

        if (false === $map = $statement->fetchAssociative()) {
            throw UnknownMap::withId($mapId);
        }

        $markers = \Safe\json_decode($map['markers'], true);
        $assets = [];
        foreach ($markers as $markerIndex => $marker) {
            foreach ($marker['markerGallery'] as $assetId) {
                $filename = $this->fetchAssetFilename($assetId);
                $assets[$marker['markerId']][$assetId] = $this->router->generate(
                    'open_asset',
                    [
                        'mapId' => $mapId,
                        'filter' => 'thumbnail',
                        'filename' => $filename,
                    ],
                    UrlGeneratorInterface::ABSOLUTE_URL
                );;
            }
        }

        /* @phpstan-ignore-next-line */
        return Map::fromState($map);
    }

    private function fetchAssetFilename(string $assetId): string
    {
        try {
            $statement = $this->connection->executeQuery(
                <<<SQL
                SELECT filename
                FROM asset
                WHERE "assetId" = :assetId
                SQL,
                ['assetId' => $assetId]
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }

        return $statement->fetchOne();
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
                           null as "markerCategories",
                           owner,
                           tag,
                           "accessibleThroughLink"
                    FROM map 
                    WHERE owner = :cartographer OR :cartographer = ANY("cartographersAllowedToEditMap")
                    ORDER BY name ASC 
SQL;

                $statement = $this->connection->executeQuery(
                    $sql,
                    ['cartographer' => $cartographer]
                );

                while ($map = $statement->fetchAssociative()) {
                    /* @phpstan-ignore-next-line */
                    yield Map::fromState($map);
                }
            } catch (\Exception $e) {
                throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
            }
        };

        return new SetOfReadModel($executeQuery($cartographer));
    }
}
