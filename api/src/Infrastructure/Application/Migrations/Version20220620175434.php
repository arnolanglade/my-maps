<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20220620175434 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Update the map gallery';
    }

    public function up(Schema $schema): void
    {
        $sql = <<<SQL
        UPDATE map 
        SET "mapGallery" = asset."mapGallery"
        FROM (
            SELECT "mapId", ARRAY_AGG(asset."assetId") AS "mapGallery"
            FROM asset
            GROUP BY "mapId"
        ) AS asset
        WHERE map."mapId" = asset."mapId"
        SQL;

        $this->addSql($sql);
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
