<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210203190800 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Add icon field to category';
    }

    public function up(Schema $schema) : void
    {
        $this->addSql('ALTER TABLE account ADD "isAdmin" boolean;');
        $this->addSql('ALTER TABLE cartographer ADD "isAdmin" boolean;');
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
