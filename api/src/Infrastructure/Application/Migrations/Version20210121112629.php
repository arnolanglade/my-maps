<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20210121112629 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Add description field to map';
    }

    public function up(Schema $schema) : void
    {
        $this->addSql('ALTER TABLE map ADD description text;');
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
