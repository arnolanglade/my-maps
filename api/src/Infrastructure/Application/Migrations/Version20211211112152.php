<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20211211112152 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Save all marker categories';
    }

    public function up(Schema $schema): void
    {
        $this->addSql(<<<SQL
        ALTER TABLE "category" ADD "labelEn" text DEFAULT ''
        SQL);

        $this->addSql(<<<SQL
        ALTER TABLE "category" ADD "labelFr" text DEFAULT ''
        SQL);

        $this->addSql(<<<SQL
        UPDATE category 
        SET "labelEn" = INITCAP(REPLACE(c.code, '-',' ')), "labelFr" = INITCAP(REPLACE(c.code, '-',' '))
        FROM category c
        WHERE c.code = category.code
        SQL);
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
