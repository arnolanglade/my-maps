<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Category\Storage\Command;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Command\Category\Categories;
use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use MyMaps\Libraries\MessageBus\Command\EventBus;

class PostgreSqlCategories implements Categories
{
    private Connection $connection;
    private EventBus $eventBus;

    public function __construct(Connection $connection, EventBus $eventBus)
    {
        $this->connection = $connection;
        $this->eventBus = $eventBus;
    }

    public function get(CategoryCode $categoryCode): Category
    {
        throw new \Exception();
//        $statement = $this->executeQuery(
//            'SELECT "mapId", cartographer, name, markers FROM map WHERE "mapId" = :mapId',
//            ['mapId' => (string) $categoryCode]
//        );
//
//        if (false === $map = $statement->fetchAssociative()) {
//            throw UnknownMap::withId($categoryCode);
//        }
//
//        /* @phpstan-ignore-next-line */
//        return Map::fromState($map);
    }

    public function add(Category $category): void
    {
        throw new \Exception();
//        try {
//            $this->get($category->id());
//
//            $this->executeQuery(
//                'UPDATE map SET name = :name, markers = :markers WHERE "mapId" = :mapId',
//                $category->toState()
//            );
//        } catch (UnknownMap $e) {
//            $this->executeQuery(
//                'INSERT INTO map ("mapId", cartographer, name, markers) VALUES (:mapId, :cartographer, :name, :markers)',
//                $category->toState()
//            );
//        }
//
//        foreach ($category->recordedMessages() as $event) {
//            $this->eventBus->handle($event);
//        }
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
