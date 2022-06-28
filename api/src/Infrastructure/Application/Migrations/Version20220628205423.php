<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
use MyMaps\Domain\Cartography\Command\Asset\AssetGallery;
use MyMaps\Domain\Cartography\Command\Asset\ExifData;
use MyMaps\Domain\Cartography\Command\Asset\TookAt;
use Symfony\Component\DependencyInjection\ContainerAwareInterface;
use Symfony\Component\DependencyInjection\ContainerAwareTrait;

final class Version20220628205423 extends AbstractMigration implements ContainerAwareInterface
{
    use ContainerAwareTrait;

    public function getDescription(): string
    {
        return 'Fix the width and height of an asset';
    }

    public function up(Schema $schema): void
    {
        $mapGallery = $this->container->get(AssetGallery::class);
        $statement = $this->connection->executeQuery('SELECT "assetId", path FROM asset');
        foreach ($statement->fetchAllAssociative() as $asset) {
            $content = $mapGallery->read($asset['path']);
            \file_put_contents('/tmp/asset.jpg', $content);
            $data = @\exif_read_data('/tmp/asset.jpg');
            $exifData = new ExifData(false === $data ? [] : $data);

            $this->addSql(
                'UPDATE asset set width = :width, height = :height WHERE "assetId" = :id',
                [
                    'width' => $exifData->width(),
                    'height' => $exifData->height(),
                    'id' => $asset['assetId'],
                ]
            );
        }
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
