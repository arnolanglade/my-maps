<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
use MyMaps\Domain\Cartography\Command\Map\Asset\AssetGallery;
use MyMaps\Domain\Cartography\Command\Map\Asset\TookAt;
use Symfony\Component\DependencyInjection\ContainerAwareInterface;
use Symfony\Component\DependencyInjection\ContainerAwareTrait;

final class Version20220603212930 extends AbstractMigration implements ContainerAwareInterface
{
    use ContainerAwareTrait;

    public function getDescription(): string
    {
        return 'Fill in the tookAt field';
    }

    public function up(Schema $schema): void
    {
        $mapGallery = $this->container->get(AssetGallery::class);
        $statement = $this->connection->executeQuery('SELECT "assetId", path FROM asset');
        foreach ($statement->fetchAllAssociative() as $asset) {
            try {
                $content = $mapGallery->read($asset['path']);
                \file_put_contents('/tmp/asset.jpg', $content);
                $exifData = \exif_read_data('/tmp/asset.jpg');
                $tookAt = $exifData ? $exifData['DateTimeOriginal'] ?? '' : '';
            } catch (\Exception) {
                $tookAt = '';
            }

            $this->addSql(
                'UPDATE asset set "tookAt" = :tookAt WHERE "assetId" = :id',
                [
                    'tookAt' => (new TookAt($tookAt))->toState(),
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
