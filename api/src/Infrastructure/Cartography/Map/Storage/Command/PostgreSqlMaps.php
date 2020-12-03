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
        $statement = $this->executeQuery(
            'SELECT "mapId", cartographer, name, markers FROM map WHERE "mapId" = :mapId',
            ['mapId' => (string) $mapId]
        );

        if (false === $map = $statement->fetchAssociative()) {
            throw UnknownMap::withId($mapId);
        }

        /* @phpstan-ignore-next-line */
        return Map::fromState($map);
    }

    public function add(Map $map): void
    {
        try {
            $this->get($map->id());

            $this->executeQuery(
                'UPDATE map SET name = :name, markers = :markers WHERE "mapId" = :mapId',
                $map->toState()
            );
        } catch (UnknownMap $e) {
            $this->executeQuery(
                'INSERT INTO map ("mapId", cartographer, name, markers) VALUES (:mapId, :cartographer, :name, :markers)',
                $map->toState()
            );
        }

        foreach ($map->recordedMessages() as $event) {
            $this->eventBus->handle($event);
        }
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
