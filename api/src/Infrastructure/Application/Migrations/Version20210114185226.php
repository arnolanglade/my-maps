<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210114185226 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Turn marker id into an uuid';
    }

    public function up(Schema $schema) : void
    {
        $this->addSql('ALTER TABLE marker ADD "mapboxId" text;');
        $this->addSql('UPDATE marker SET "mapboxId" = marker."markerId";');
        $this->addSql('ALTER TABLE marker DROP "markerId";');
        $this->addSql('CREATE EXTENSION IF NOT EXISTS "uuid-ossp";');
        $this->addSql('ALTER TABLE marker ADD "markerId" uuid DEFAULT uuid_generate_v4();');
        $this->addSql('ALTER TABLE marker ADD PRIMARY KEY ("markerId", "mapId");');
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
