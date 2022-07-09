<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Asset\Storage\Command;

use Doctrine\DBAL\Connection;
use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Service\FilterService;
use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;
use MyMaps\Domain\Cartography\Command\Map\Asset\AssetGallery;

class FlysystemAssetGallery implements AssetGallery
{
    public function __construct(
        private FilesystemInterface $mapGalleryFilesystem,
        private FilterService $filterService,
        private Connection $connection,
    ) {
    }

    public function add(Asset $asset): void
    {
        $this->storeAssetInDatabase($asset);
        $this->storeAssetOnFileSystem($asset);
        $this->filterService->warmUpCache($asset->path(), 'thumbnail');
        $this->filterService->warmUpCache($asset->path(), 'preview');
    }

    private function storeAssetOnFileSystem(Asset $asset): void
    {
        $isWritten = $this->mapGalleryFilesystem->write(
            $asset->path(),
            $asset->content()
        );

        if (!$isWritten) {
            throw new \LogicException("You cannot add the asset {$asset->path()} to the map gallery");
        }
    }

    private function storeAssetInDatabase(Asset $asset): void
    {
        try {
            $this->connection->executeQuery(
                'INSERT INTO asset ("assetId", path, "mapId", filename, width, height, "addedBy", "tookAt") VALUES (:assetId, :path, :mapId, :filename, :width, :height, :addedBy, :tookAt)',
                $asset->toState()
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }
    }

    /**
     * @deprecated
     *
     * Only used in a migration
     */
    public function read(string $path): string
    {
        if (false === $content = $this->mapGalleryFilesystem->read($path)) {
            throw new \Exception('Cannot read the asset');
        }

        return $content;
    }
}
