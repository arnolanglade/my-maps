<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20211031103616 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add tag field to map';
    }

    public function up(Schema $schema): void
    {
        $this->addSql("ALTER TABLE map ADD tag text DEFAULT 'none'");
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
