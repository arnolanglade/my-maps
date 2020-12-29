<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20201229105903 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Create the category table';
    }

    public function up(Schema $schema) : void
    {
        $sql = <<<SQL
            CREATE TABLE category (
                code varchar(100) PRIMARY KEY,
                color varchar(6) UNIQUE
            )
        SQL;

        $this->addSql($sql);
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
