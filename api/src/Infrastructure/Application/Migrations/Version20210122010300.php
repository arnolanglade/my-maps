<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210122010300 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Turn description into empty string';
    }

    public function up(Schema $schema) : void
    {
        $this->addSql("UPDATE map SET description = '';");
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
