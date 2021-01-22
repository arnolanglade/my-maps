<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210122161003 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Replace spaces by dashes in categories';
    }

    public function up(Schema $schema): void
    {
        $this->addSql("UPDATE marker SET categories = string_to_array(replace(array_to_string(categories, '#@#'), ' ', '-'), '#@#');");
        $this->addSql("DELETE from category WHERE code = 'fast-food';");
        $this->addSql("UPDATE category SET code = replace(code, ' ', '-');");
        $sql = <<<SQL
INSERT INTO category (code)
SELECT category.code AS code
FROM (SELECT DISTINCT unnest(marker.categories) AS code FROM marker) AS category
WHERE category.code NOT IN (SELECT * FROM category)
SQL;

        $this->addSql($sql);
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
