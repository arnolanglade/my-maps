<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\Storage\Command;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Result;
use MyMaps\Domain\Cartography\Command\Map\Map;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\Map\UnknownMap;
use MyMaps\Infrastructure\Application\Database\PsqlArrayType;
use MyMaps\Libraries\MessageBus\Command\EventBus;

class PostgreSqlMaps implements Maps
{
    public function __construct(
        private Connection $connection,
        private AssetStorage $assetGallery,
        private EventBus $eventBus
    ) {
    }

    public function get(MapId $mapId): Map
    {
        $sql = <<<SQL
            SELECT 
                map."mapId", 
                owner, 
                map.name, 
                map.description,
                map."accessibleThroughLink",
                map.tag,
                array_to_json(map."cartographersAllowedToEditMap") AS "cartographersAllowedToEditMap", 
                COALESCE(json_agg(marker) FILTER (WHERE marker."markerId" IS NOT NULL), '[]') AS markers
            FROM map
            LEFT JOIN marker ON (map."mapId" = marker."mapId")
            WHERE map."mapId" = :mapId
            GROUP BY map."mapId"
        SQL;

        $statement = $this->executeQuery($sql, ['mapId' => (string) $mapId]);

        if (false === $map = $statement->fetchAssociative()) {
            throw UnknownMap::withId($mapId);
        }

        /* @phpstan-ignore-next-line */
        return Map::fromState($map);
    }

    public function add(Map $map): void
    {
        $state = $map->toState();

        $sql = <<<SQL
            INSERT INTO map ("mapId", owner, name, description, "cartographersAllowedToEditMap", "accessibleThroughLink", tag, "markerCategories") 
            VALUES (:mapId, :owner, :name, :description, :cartographersAllowedToEditMap, :accessibleThroughLink, :tag, :markerCategories)
            ON CONFLICT ("mapId")
            DO UPDATE SET 
                name = :name, 
                description = :description, 
                "accessibleThroughLink" = :accessibleThroughLink, 
                "cartographersAllowedToEditMap" = :cartographersAllowedToEditMap,
                "markerCategories" = :markerCategories,
                tag = :tag;
        SQL;

        $this->executeQuery($sql, $state, [
            'accessibleThroughLink' => \PDO::PARAM_BOOL,
            'cartographersAllowedToEditMap' => PsqlArrayType::PSQL_ARRAY,
            'markerCategories' => PsqlArrayType::PSQL_ARRAY,
        ]);

        $this->executeQuery('DELETE FROM marker WHERE "mapId" = :mapId;', ['mapId' => (string) $map->id()]);
        foreach ($state['markers'] as $marker) {
            $sql = <<<SQL
                INSERT INTO marker ("markerId", "mapId", "mapboxId", latitude, longitude, name, address, description, link, categories, "addedBy", "hideOnMapAccessibleThroughLink", "markerGallery", "addedAt") 
                VALUES (:markerId, :mapId, :mapboxId, :latitude, :longitude, :name, :address, :description, :link, :categories, :addedBy, :hideOnMapAccessibleThroughLink, :markerGallery, :addedAt)
            SQL;
            $this->executeQuery($sql, $marker + ['mapId' => (string) $map->id()], [
                'hideOnMapAccessibleThroughLink' => \PDO::PARAM_BOOL,
                'categories' => PsqlArrayType::PSQL_ARRAY,
                'markerGallery' => PsqlArrayType::PSQL_ARRAY,
            ]);
        }

        foreach ($state['mapGallery'] as $asset) {
            $this->assetGallery->add($asset);
        }

        foreach ($map->recordedMessages() as $event) {
            $this->eventBus->handle($event);
        }
    }

    public function all(): \Generator
    {
        $sql = <<<SQL
            SELECT 
                map."mapId", 
                owner, 
                map.name, 
                map.description,
                map."accessibleThroughLink",
                map.tag,
                array_to_json(map."cartographersAllowedToEditMap") AS "cartographersAllowedToEditMap", 
                COALESCE(json_agg(marker) FILTER (WHERE marker."markerId" IS NOT NULL), '[]') AS markers
            FROM map
            LEFT JOIN marker ON (map."mapId" = marker."mapId")
            GROUP BY map."mapId"
        SQL;

        $statement = $this->executeQuery($sql, []);

        while ($map = $statement->fetchAssociative()) {
            /* @phpstan-ignore-next-line */
            yield Map::fromState($map);
        }
    }

    /**
     * @param array<string, mixed>      $data
     * @param array<string, int|string> $types
     */
    private function executeQuery(string $sql, array $data, array $types = []): Result
    {
        try {
            return $this->connection->executeQuery($sql, $data, $types);
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }
    }
}
