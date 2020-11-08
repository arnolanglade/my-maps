<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20201108121023 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create account table';
    }

    public function up(Schema $schema): void
    {
        $sql = <<<SQL
            CREATE TABLE account (
                "accountId" uuid PRIMARY KEY,
                username varchar(100) UNIQUE,
                email varchar(100),
                password varchar(60)
            )
        SQL;

        $this->addSql($sql);
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
