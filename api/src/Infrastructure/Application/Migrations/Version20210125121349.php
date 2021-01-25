<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20210125121349 extends AbstractMigration
{
    public function getDescription() : string
    {
        return 'Add missing categories';
    }

    public function up(Schema $schema) : void
    {
        $sql = <<<SQL
    INSERT INTO category (code) VALUES
        ('aerialway'),
        ('airfield'),
        ('airport'),
        ('alcohol-shop'),
        ('amusement-park'),
        ('aquarium'),
        ('art-gallery'),
        ('attraction'),
        ('bakery'),
        ('bank'),
        ('bar'),
        ('baseball'),
        ('bbq'),
        ('beach'),
        ('beer'),
        ('bicycle'),
        ('blood-bank'),
        ('bowling-alley'),
        ('bridge'),
        ('building'),
        ('bus'),
        ('cafe'),
        ('campsite'),
        ('car-rental'),
        ('car-repair'),
        ('casino'),
        ('castle'),
        ('cemetery'),
        ('charging-station'),
        ('cinema'),
        ('city'),
        ('clothing-store'),
        ('college'),
        ('communications-tower'),
        ('confectionery'),
        ('dam'),
        ('danger'),
        ('dentist'),
        ('doctor'),
        ('dog-park'),
        ('drinking-water'),
        ('embassy'),
        ('farm'),
        ('fast-food'),
        ('ferry'),
        ('fire-station'),
        ('fitness-centre'),
        ('florist'),
        ('fuel'),
        ('gaming'),
        ('garden'),
        ('golf'),
        ('grocery'),
        ('hairdresser'),
        ('harbor'),
        ('hardware'),
        ('heliport'),
        ('home'),
        ('horse-riding'),
        ('hospital'),
        ('ice-cream'),
        ('industry'),
        ('information'),
        ('jewelry-store'),
        ('karaoke'),
        ('laundry'),
        ('library'),
        ('lighthouse'),
        ('lodging'),
        ('logging'),
        ('mobile-phone'),
        ('monument'),
        ('mountain'),
        ('museum'),
        ('music'),
        ('natural'),
        ('optician'),
        ('paint'),
        ('park'),
        ('parking'),
        ('pharmacy'),
        ('picnic-site'),
        ('place-of-worship'),
        ('playground'),
        ('police'),
        ('post'),
        ('prison'),
        ('rail'),
        ('rail-metro'),
        ('recycling'),
        ('religious-buddhist'),
        ('religious-christian'),
        ('religious-jewish'),
        ('religious-muslim'),
        ('restaurant'),
        ('school'),
        ('shelter'),
        ('shop'),
        ('skateboard'),
        ('skiing'),
        ('slaughterhouse'),
        ('stadium'),
        ('sushi'),
        ('swimming'),
        ('teahouse'),
        ('telephone'),
        ('theatre'),
        ('toilet'),
        ('town-hall'),
        ('veterinary'),
        ('viewpoint'),
        ('volcano'),
        ('warehouse'),
        ('waste-basket'),
        ('watch'),
        ('waterfall'),
        ('watermill'),
        ('windmill'),
        ('zoo')
        ON CONFLICT DO NOTHING;
SQL;

        $this->addSql('ALTER TABLE map ADD markers jsonb');
    }

    public function down(Schema $schema) : void
    {
        $this->throwIrreversibleMigrationException();
    }
}
