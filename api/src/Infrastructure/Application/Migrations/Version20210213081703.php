<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210213081703 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Add description and link fields to marker table with default value';
    }

    public function up(Schema $schema) : void
    {
        $this->addSql('ALTER TABLE marker DROP description, DROP link;');
        $this->addSql("ALTER TABLE marker ADD link text DEFAULT '';");
        $this->addSql("ALTER TABLE marker ADD description text DEFAULT '';");
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
