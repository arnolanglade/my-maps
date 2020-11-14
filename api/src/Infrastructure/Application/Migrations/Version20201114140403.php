<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20201114140403 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add renewal token storage';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE account ADD "renewalPasswordToken" varchar(20)');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
