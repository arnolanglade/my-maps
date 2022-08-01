<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\Storage\Command;

use Doctrine\DBAL\Connection;
use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Service\FilterService;
use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;

/**
 * @phpstan-import-type State from Asset as AssetState
 */
class AssetStorage
{
    public function __construct(
        private FilesystemInterface $mapGalleryFilesystem,
        private FilterService $filterService,
        private Connection $connection,
    ) {
    }

    /**
     * @param AssetState $asset
     */
    public function add(array $asset): void
    {
        $this->storeAssetInDatabase($asset);
        $this->storeAssetOnFileSystem($asset);
        $this->filterService->warmUpCache($asset['path'], 'thumbnail');
        $this->filterService->warmUpCache($asset['path'], 'preview');
    }

    /**
     * @param AssetState $asset
     */
    private function storeAssetOnFileSystem(array $asset): void
    {
        $isWritten = $this->mapGalleryFilesystem->write(
            $asset['path'],
            $asset['content']
        );

        if (!$isWritten) {
            throw new \LogicException("You cannot add the asset {$asset['path']} to the map gallery");
        }
    }

    /**
     * @param AssetState $asset
     */
    private function storeAssetInDatabase(array $asset): void
    {
        try {
            $this->connection->executeQuery(
                'INSERT INTO asset ("assetId", path, "mapId", filename, width, height, "addedBy", "tookAt") VALUES (:assetId, :path, :mapId, :filename, :width, :height, :addedBy, :tookAt)',
                $asset
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }
    }
}
