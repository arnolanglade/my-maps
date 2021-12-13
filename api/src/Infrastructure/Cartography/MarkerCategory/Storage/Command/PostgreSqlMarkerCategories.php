<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MarkerCategory\Storage\Command;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Result;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategories;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategory;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\UnknownMarkerCategory;
use MyMaps\Libraries\MessageBus\Command\EventBus;

class PostgreSqlMarkerCategories implements MarkerCategories
{
    public function __construct(
        private Connection $connection,
        private EventBus $eventBus
    ) {
    }

    public function get(MarkerCategoryCode $categoryCode): MarkerCategory
    {
        $statement = $this->executeQuery(
            'SELECT code, icon FROM category WHERE code = :code',
            ['code' => (string) $categoryCode]
        );

        if (false === $category = $statement->fetchAssociative()) {
            throw UnknownMarkerCategory::withCode($categoryCode);
        }

        /* @phpstan-ignore-next-line */
        return MarkerCategory::fromState($category);
    }

    public function add(MarkerCategory ...$categories): void
    {
        foreach ($categories as $category) {
            $sql = <<<SQL
                INSERT INTO category (code, icon) 
                VALUES (:code, :icon)
                ON CONFLICT (code)
                DO UPDATE SET icon = :icon;
            SQL;

            $this->executeQuery($sql, $category->toState());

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
            return $this->connection->executeQuery($sql, $data);
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }
    }
}
