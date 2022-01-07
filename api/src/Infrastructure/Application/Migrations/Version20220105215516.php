<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20220105215516 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'add markerGallery to marker';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE marker ADD "markerGallery" uuid[] default array[]::uuid[]');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
