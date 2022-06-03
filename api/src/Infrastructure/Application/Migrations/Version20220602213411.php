<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20220602213411 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add tookAt field to asset';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE asset ADD "tookAt" TIMESTAMPTZ');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
