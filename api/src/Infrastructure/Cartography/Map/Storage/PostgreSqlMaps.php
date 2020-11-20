<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\Storage;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Cartographer\UnknownCartographer;
use MyMaps\Domain\Cartography\Map\Map;
use MyMaps\Domain\Cartography\Map\Maps;
use MyMaps\Domain\Cartography\Map\UnknownMap;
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

    public function get($mapId): Map
    {
        $statement = $this->executeQuery(
            'SELECT "mapId", name FROM map WHERE "mapId" = :mapId',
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
                'UPDATE map SET name = :name, WHERE mapId = :mapId',
                $map->toState()
            );
        } catch (UnknownMap $e) {
            $this->executeQuery(
                'INSERT INTO map ("mapId", name) VALUES (:mapId, :name)',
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
