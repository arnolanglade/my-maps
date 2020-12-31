<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use Symfony\Component\DependencyInjection\ContainerAwareInterface;
use Symfony\Component\DependencyInjection\ContainerInterface;

final class Version20201229174611 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create the marker table';
    }

    public function up(Schema $schema): void
    {
        $sql = <<<SQL
            CREATE TABLE marker (
                "markerId" varchar(100),
                "mapId" uuid,
                icon varchar(100),
                latitude float8,
                longitude float8,
                name varchar(255),
                address varchar(255),
                categories varchar[],
                PRIMARY KEY("markerId", "mapId"),
                FOREIGN KEY("mapId") REFERENCES map("mapId")
            );
        SQL;

        $this->addSql($sql);

        $statement = $this->connection->executeQuery('SELECT "mapId", markers FROM map');
        $maps = $statement->fetchAllAssociative();
        foreach ($maps as $map) {
            foreach (\Safe\json_decode($map['markers'], true) as $marker) {
                $marker['categories'] = '{'.implode(',', $marker['placeCategories']).'}';
                $marker['address'] = $marker['placeAddress'];
                $marker['name'] = $marker['placeName'];
                unset($marker['placeCategories'], $marker['placeAddress'], $marker['placeName']);
                $sql = <<<SQL
                    INSERT INTO marker ("markerId", "mapId", icon, latitude, longitude, name, address, categories) 
                    VALUES (:markerId, :mapId, :icon, :latitude, :longitude, :name, :address, :categories)
                SQL;
                $this->addSql($sql, $marker + ['mapId' => $map['mapId']]);
            }
        }

        $this->addSql('ALTER TABLE map DROP markers');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
