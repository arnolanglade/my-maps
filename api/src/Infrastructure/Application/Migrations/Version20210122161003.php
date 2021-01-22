<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210122161003 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Replace spaces by dashes in marker categories';
    }

    public function up(Schema $schema) : void
    {
        $this->addSql("UPDATE marker SET categories = string_to_array(replace(array_to_string(categories, '#@#'), ' ', '-'), '#@#');");
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
