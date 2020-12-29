<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Category\Storage\Command;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Command\Category\Categories;
use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use MyMaps\Domain\Cartography\Command\Category\UnknownCategory;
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
        $statement = $this->executeQuery(
            'SELECT code, color FROM category WHERE code = :code',
            ['code' => (string) $categoryCode]
        );

        if (false === $category = $statement->fetchAssociative()) {
            throw UnknownCategory::withCode($categoryCode);
        }

        /* @phpstan-ignore-next-line */
        return Category::fromState($category);
    }

    public function add(Category ...$categories): void
    {
        foreach ($categories as $category) {
            try {
                $this->get($category->code());

                $this->executeQuery(
                    'UPDATE category SET color = :color WHERE code = :code',
                    $category->toState()
                );
            } catch (UnknownCategory $e) {
                $this->executeQuery(
                    'INSERT INTO category (code, color) VALUES (:code, :color)',
                    $category->toState()
                );
            }

            foreach ($category->recordedMessages() as $event) {
                $this->eventBus->handle($event);
            }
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
