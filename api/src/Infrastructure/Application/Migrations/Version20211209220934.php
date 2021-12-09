<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20211209220934 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Delete categories';
    }

    public function up(Schema $schema): void
    {
        $sql = <<<SQL
        DELETE FROM "category" WHERE code in (
            'alcohol', 
             'art',
             'baseball',
             'beer',
             'bicycle',
             'bistro',
             'bowl',
             'bowling',
             'candy',
             'candy-store',
             'coffee',
             'communications-tower',
             'cross',
             'dog-park',
             'drinking-water',
             'event-space',
             'farmers',
             'favorites',
             'french-food',
             'fuel',
             'hardware',
             'historic',
             'historical',
             'history',
             'industry',
             'irish-pub',
             'leisure',
             'liquor',
             'logging',
             'man-made',
             'Market',
             'mobile-phone',
             'music',
             'music-event space',
             'music-events venue',
             'music-record',
             'music-venue',
             'natural',
             'paint',
             'painting',
             'port',
             'rail',
             'rail-metro',
             'skateboard',
             'slaughterhouse',
             'soccer',
             'soccer-stadium',
             'sushi',
             'swiss-food',
             'tech-startup',
             'tourism',
             'wine',
             'theater',
             'want-to-go',
             'watch',
             'tapas'
        )
        SQL;

        $this->addSql($sql);
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
