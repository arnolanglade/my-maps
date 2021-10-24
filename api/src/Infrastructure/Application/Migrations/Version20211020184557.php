<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20211020184557 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add isPremium field to cartographer';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE cartographer ADD "isPremium" boolean DEFAULT false');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
