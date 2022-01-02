<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20220102220729 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add assetId to asset';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE asset DROP CONSTRAINT asset_pkey');
        $this->addSql('ALTER TABLE asset ADD "assetId" uuid PRIMARY KEY DEFAULT uuid_generate_v4()');
        $this->addSql('CREATE UNIQUE INDEX asset_unique_path ON asset("path")');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
