<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MarkerCategory\Storage\Query;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Query\MarkerCategory\Categories;
use MyMaps\Domain\Cartography\Query\MarkerCategory\Category;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

class PostgreSqlCategories implements Categories
{
    public function __construct(private Connection $connection)
    {
    }

    public function all(): ReadModel
    {
        $executeQuery = function (): \Generator {
            try {
                /** @var Result $statement */
                $statement = $this->connection->executeQuery(<<<SQL
                SELECT code, icon 
                FROM category 
                WHERE icon <> ''
                ORDER BY code ASC                
                SQL);

                while ($category = $statement->fetchAssociative()) {
                    /* @phpstan-ignore-next-line */
                    yield Category::fromState($category);
                }
            } catch (\Exception $e) {
                throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
            }
        };

        return new SetOfReadModel($executeQuery());
    }
}
