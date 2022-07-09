<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\Storage\Query;

use Doctrine\DBAL\Connection;
use MyMaps\Domain\Cartography\Query\Map\FindMapsByCartographer;
use MyMaps\Domain\Cartography\Query\Map\Map;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

class PostgresqlFindMapsByCartographer implements FindMapsByCartographer
{
    public function __construct(
        private Connection $connection,
    ) {
    }

    public function __invoke(string $cartographer): ReadModel
    {
        $executeQuery = function (string $cartographer): \Generator {
            try {
                $sql = <<<SQL
                    SELECT 
                           "mapId", 
                           name, 
                           description, 
                           array_to_json("cartographersAllowedToEditMap") AS "cartographersAllowedToEditMap", 
                           null as markers,
                           null as "markerCategories",
                           null as "assetGallery",
                           owner,
                           tag,
                           "accessibleThroughLink"
                    FROM map 
                    WHERE owner = :cartographer OR :cartographer = ANY("cartographersAllowedToEditMap")
                    ORDER BY name ASC 
SQL;

                $statement = $this->connection->executeQuery(
                    $sql,
                    ['cartographer' => $cartographer]
                );

                while ($map = $statement->fetchAssociative()) {
                    /* @phpstan-ignore-next-line */
                    yield Map::fromState($map);
                }
            } catch (\Exception $e) {
                throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
            }
        };

        return new SetOfReadModel($executeQuery($cartographer));
    }
}
