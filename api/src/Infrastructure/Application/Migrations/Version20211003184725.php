<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20211003184725 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add addedBy field to marker table';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE marker ADD "addedBy" varchar(100)');
        $this->addSql('UPDATE marker SET "addedBy" = map.owner FROM map WHERE marker."addedBy" IS NULL');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
