<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210206172316 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Fix schema';
    }

    public function up(Schema $schema): void
    {
        $this->addSql("UPDATE category SET icon = '' WHERE icon IS NULL");
        $this->addSql('UPDATE cartographer SET "isAdmin" = \'1\' WHERE username = \'arn0\'');
        $this->addSql('UPDATE account SET "isAdmin" = \'1\' WHERE username = \'arn0\'');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
