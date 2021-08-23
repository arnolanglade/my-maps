<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210823204207 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add accessibleThroughLink field';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE map ADD "accessibleThroughLink" boolean DEFAULT false');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
