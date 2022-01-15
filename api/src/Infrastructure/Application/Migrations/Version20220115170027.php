<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20220115170027 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add default value to mapGallery and markerGallery';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('UPDATE map set "mapGallery" = \'{}\' WHERE "mapGallery" IS NULL');
        $this->addSql('UPDATE marker set "markerGallery" = \'{}\' WHERE "markerGallery" IS NULL');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
