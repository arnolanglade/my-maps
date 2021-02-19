<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210217191723 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add field cartographersAllowedToEditMap to map';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE map ADD "cartographersAllowedToEditMap" varchar[]');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
