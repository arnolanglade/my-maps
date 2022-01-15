<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MarkerCategory\Storage\Query;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Result;
use MyMaps\Domain\Cartography\Query\MarkerCategory\AskForAllCategories;
use MyMaps\Domain\Cartography\Query\MarkerCategory\MarkerCategory;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

class PostgreSQLAskForAllCategories implements AskForAllCategories
{
    public function __construct(private Connection $connection)
    {
    }

    public function __invoke(): ReadModel
    {
        $executeQuery = function (): \Generator {
            try {
                /** @var Result $statement */
                $statement = $this->connection->executeQuery(<<<SQL
                SELECT code, icon, "labelEn", "labelFr"
                FROM category 
                ORDER BY code ASC                
                SQL);

                while ($category = $statement->fetchAssociative()) {
                    /* @phpstan-ignore-next-line */
                    yield MarkerCategory::fromState($category);
                }
            } catch (\Exception $e) {
                throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
            }
        };

        return new SetOfReadModel($executeQuery());
    }
}
