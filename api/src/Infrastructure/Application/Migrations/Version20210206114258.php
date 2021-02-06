<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210206114258 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add category icon to categories';
    }

    public function up(Schema $schema): void
    {
        $sql = <<<SQL
        INSERT INTO category (code, icon) VALUES
            ('alcohol-shop', 'alcohol-shop'),
            ('amusement-park', 'amusement-park'),
            ('art-gallery', 'art-gallery'),
            ('car-rental', 'car-rental'),
            ('car-repair', 'car-repair'),
            ('blood-bank', 'blood-bank'),
            ('bowling-alley', 'bowling-alley'),
            ('charging-station', 'charging-station'),
            ('clothing-store', 'clothing-store'),
            ('communications-tower', 'communications-tower'),
            ('dog-park', 'dog-park'),
            ('drinking-water', 'drinking-water'),
            ('fast-food', 'fast-food'),
            ('fire-station', 'fire-station'),
            ('fitness-centre', 'fitness-centre'),
            ('horse-riding', 'horse-riding'),
            ('ice-cream', 'ice-cream'),
            ('jewelry-store', 'jewelry-store'),
            ('mobile-phone', 'mobile-phone'),
            ('picnic-site', 'picnic-site'),
            ('place-of-worship', 'place-of-worship'),
            ('rail-metro', 'rail-metro'),
            ('religious-buddhist', 'religious-buddhist'),
            ('religious-christian', 'religious-christian'),
            ('religious-jewish', 'religious-jewish'),
            ('religious-muslim', 'religious-muslim'),
            ('town-hall', 'town-hall'),
            ('waste-basket', 'waste-basket'),
            ('recycling', 'recycling'),
            ('aerialway', 'aerialway'),
            ('airfield', 'airfield'),
            ('airport', 'airport'),
            ('aquarium', 'aquarium'),
            ('attraction', 'attraction'),
            ('bakery', 'bakery'),
            ('bank', 'bank'),
            ('bar', 'bar'),
            ('baseball', 'baseball'),
            ('bbq', 'bbq'),
            ('beach', 'beach'),
            ('beer', 'beer'),
            ('bicycle', 'bicycle'),
            ('bridge', 'bridge'),
            ('building', 'building'),
            ('bus', 'bus'),
            ('cafe', 'cafe'),
            ('campsite', 'campsite'),
            ('casino', 'casino'),
            ('castle', 'castle'),
            ('cemetery', 'cemetery'),
            ('cinema', 'cinema'),
            ('city', 'city'),
            ('college', 'college'),
            ('confectionery', 'confectionery'),
            ('dam', 'dam'),
            ('danger', 'danger'),
            ('dentist', 'dentist'),
            ('doctor', 'doctor'),
            ('embassy', 'embassy'),
            ('farm', 'farm'),
            ('ferry', 'ferry'),
            ('florist', 'florist'),
            ('fuel', 'fuel'),
            ('gaming', 'gaming'),
            ('garden', 'garden'),
            ('golf', 'golf'),
            ('grocery', 'grocery'),
            ('hairdresser', 'hairdresser'),
            ('harbor', 'harbor'),
            ('hardware', 'hardware'),
            ('heliport', 'heliport'),
            ('home', 'home'),
            ('hospital', 'hospital'),
            ('industry', 'industry'),
            ('information', 'information'),
            ('karaoke', 'karaoke'),
            ('laundry', 'laundry'),
            ('library', 'library'),
            ('lighthouse', 'lighthouse'),
            ('lodging', 'lodging'),
            ('logging', 'logging'),
            ('monument', 'monument'),
            ('mountain', 'mountain'),
            ('museum', 'museum'),
            ('music', 'music'),
            ('natural', 'natural'),
            ('optician', 'optician'),
            ('paint', 'paint'),
            ('park', 'park'),
            ('parking', 'parking'),
            ('pharmacy', 'pharmacy'),
            ('playground', 'playground'),
            ('police', 'police'),
            ('post', 'post'),
            ('prison', 'prison'),
            ('rail', 'rail'),
            ('restaurant', 'restaurant'),
            ('school', 'school'),
            ('shelter', 'shelter'),
            ('shop', 'shop'),
            ('skateboard', 'skateboard'),
            ('skiing', 'skiing'),
            ('slaughterhouse', 'slaughterhouse'),
            ('stadium', 'stadium'),
            ('sushi', 'sushi'),
            ('swimming', 'swimming'),
            ('teahouse', 'teahouse'),
            ('telephone', 'telephone'),
            ('theatre', 'theatre'),
            ('toilet', 'toilet'),
            ('veterinary', 'veterinary'),
            ('viewpoint', 'viewpoint'),
            ('volcano', 'volcano'),
            ('warehouse', 'warehouse'),
            ('watch', 'watch'),
            ('waterfall', 'waterfall'),
            ('watermill', 'watermill'),
            ('windmill', 'windmill'),
            ('zoo', 'zoo')
            ON CONFLICT DO NOTHING;
SQL;

        $this->addSql($sql);
        $this->addSql('ALTER TABLE map DROP markers');
        $this->addSql('ALTER TABLE marker DROP icon');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
