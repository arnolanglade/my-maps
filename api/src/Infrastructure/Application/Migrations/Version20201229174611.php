<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20201229174611 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Create the marker table';
    }

    public function up(Schema $schema) : void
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
            )
        SQL;
        $this->addSql($sql);

        $this->addSql('ALTER TABLE map DROP markers');
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
