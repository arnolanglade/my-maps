<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210212201524 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add description and link fields to marker table';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE marker ADD description text, ADD link text;');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
