<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20211229175810 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add addedBy field';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE asset ADD "addedBy" text DEFAULT \'\'');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
