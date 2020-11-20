<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20201120231819 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Create the map table';
    }

    public function up(Schema $schema) : void
    {
        $sql = <<<SQL
            CREATE TABLE map (
                "mapId" uuid PRIMARY KEY,
                name varchar(255) UNIQUE
            )
        SQL;

        $this->addSql($sql);
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
