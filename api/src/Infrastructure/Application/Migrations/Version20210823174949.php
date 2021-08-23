<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210823174949 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Rename cartographer to owner';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE map RENAME COLUMN cartographer TO owner;');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
