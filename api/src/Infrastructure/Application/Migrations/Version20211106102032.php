<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20211106102032 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add addedAt field to marker';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE marker ADD "addedAt" TIMESTAMPTZ DEFAULT Now()');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
