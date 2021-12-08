<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MarkerCategory\Storage\Query;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Driver\Result;
use MyMaps\Domain\Cartography\Query\MarkerCategory\MarkerCategories;
use MyMaps\Domain\Cartography\Query\MarkerCategory\MarkerCategory;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

class PostgreSqlMarkerCategories implements MarkerCategories
{
    public function __construct(private Connection $connection)
    {
    }

    public function askForAllCategories(): ReadModel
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
                    yield MarkerCategory::fromState($category);
                }
            } catch (\Exception $e) {
                throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
            }
        };

        return new SetOfReadModel($executeQuery());
    }

    public function getAllMarkerCategoryDataGridRows(string $username): ReadModel
    {
        $executeQuery = function ($username): \Generator {
            try {
                /** @var Result $statement */
                $statement = $this->connection->executeQuery(<<<SQL
                    SELECT code, icon, '' as "iconColor"
                    FROM category
                    WHERE true = (SELECT "isAdmin" FROM cartographer WHERE username = :username)
                    ORDER BY code ASC                
                    SQL,
                    ['username' => $username]
                );

                while ($category = $statement->fetchAssociative()) {
                    /* @phpstan-ignore-next-line */
                    yield MarkerCategory::fromState($category);
                }
            } catch (\Exception $e) {
                throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
            }
        };

        return new SetOfReadModel($executeQuery($username));
    }
}
