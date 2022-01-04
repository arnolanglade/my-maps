<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
use MyMaps\Domain\Cartography\Command\Asset\Asset;
use MyMaps\Domain\Cartography\Command\Asset\AssetGallery;
use MyMaps\Domain\Cartography\Command\Map\Map;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use Symfony\Component\DependencyInjection\ContainerAwareInterface;
use Symfony\Component\DependencyInjection\ContainerAwareTrait;

final class Version20220104205111 extends AbstractMigration implements ContainerAwareInterface
{
    use ContainerAwareTrait;
    public function getDescription(): string
    {
        return 'add asset to the map gallery';
    }

    public function up(Schema $schema): void
    {
        /** @var Maps $maps */
        $maps = $this->container->get(Maps::class);

        $statement = $this->connection->executeQuery('SELECT "mapId", "assetId" FROM asset');

        /** @var Asset $asset */
        foreach ($statement->fetchAllAssociative() as $asset) {
            /** @var Map $map */
            $map = $maps->get(new MapId($asset['mapId']));
            $map->addAssetsToMapGallery($asset['assetId']);
            $maps->add($map);
        }
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
