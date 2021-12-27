<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20211227145729 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'convert isAdmin to role';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE account ADD role text;');
        $this->addSql('UPDATE account SET "role" = \'ROLE_ADMIN\' WHERE username = \'arn0\'');
        $this->addSql('UPDATE account SET "role" = \'ROLE_USER\' WHERE username <> \'arn0\'');
        $this->addSql('ALTER TABLE account DROP "isAdmin"');

    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
