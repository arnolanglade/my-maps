<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20201201122551 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Add markers field to map';
    }

    public function up(Schema $schema) : void
    {
        $this->addSql('ALTER TABLE map ADD markers jsonb');
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
