<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20220104185335 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'add mapGallery to map';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE map ADD "mapGallery" varchar[]');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
