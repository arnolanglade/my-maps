<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\Storage\Command;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Command\Map\Map;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\Map\UnknownMap;
use MyMaps\Libraries\MessageBus\Command\EventBus;

class PostgreSqlMaps implements Maps
{
    private Connection $connection;
    private EventBus $eventBus;

    public function __construct(Connection $connection, EventBus $eventBus)
    {
        $this->connection = $connection;
        $this->eventBus = $eventBus;
    }

    public function get(MapId $mapId): Map
    {
        $sql = <<<SQL
            SELECT 
                map."mapId", 
                cartographer, 
                map.name, 
                map.description, 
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
            INSERT INTO map ("mapId", cartographer, name, description, "cartographersAllowedToEditMap") 
            VALUES (:mapId, :cartographer, :name, :description, :cartographersAllowedToEditMap)
            ON CONFLICT ("mapId")
            DO UPDATE SET 
                name = :name, 
                description = :description, 
                "cartographersAllowedToEditMap" = :cartographersAllowedToEditMap;
        SQL;

        $this->executeQuery($sql, $state);

        $this->executeQuery('DELETE FROM marker WHERE "mapId" = :mapId;', ['mapId' => (string) $map->id()]);
        foreach ($state['markers'] as $marker) {
            $sql = <<<SQL
                INSERT INTO marker ("markerId", "mapId", "mapboxId", latitude, longitude, name, address, description, link, categories) 
                VALUES (:markerId, :mapId, :mapboxId, :latitude, :longitude, :name, :address, :description, :link, :categories)
                ON CONFLICT ("markerId", "mapId")
                DO UPDATE SET 
                    latitude = :latitude,
                    longitude = :longitude, 
                    name = :name,
                    address = :address,
                    description = :description,
                    link = :link,
                    categories = :categories
            SQL;
            $this->executeQuery($sql, $marker + ['mapId' => (string) $map->id()]);
        }

        foreach ($map->recordedMessages() as $event) {
            $this->eventBus->handle($event);
        }
    }

    /**
     * @param array<string, mixed> $data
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
