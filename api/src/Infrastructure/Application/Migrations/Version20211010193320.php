<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20211010193320 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add hideOnMapAccessibleThroughLink field to Marker';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE marker ADD "hideOnMapAccessibleThroughLink" boolean DEFAULT false');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
