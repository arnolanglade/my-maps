<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20201121152621 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add cartographer field to map';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE map ADD cartographer varchar(100)');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
