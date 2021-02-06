<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Category\Storage\Query;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Query\Category\Categories;
use MyMaps\Domain\Cartography\Query\Category\Category;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

class PostgreSqlCategories implements Categories
{
    private Connection $connection;

    public function __construct(Connection $connection)
    {
        $this->connection = $connection;
    }

    public function all(): ReadModel
    {
        $executeQuery = function (): \Generator {
            try {
                /** @var Result $statement */
                $statement = $this->connection->executeQuery('SELECT code, icon FROM category ORDER BY code ASC');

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
