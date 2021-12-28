<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Command;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Result;
use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Service\FilterService;
use MyMaps\Domain\Cartography\Command\MapGallery\MapGallery;
use MyMaps\Domain\Cartography\Command\MapGallery\Media;

class FlysystemMapGallery implements MapGallery
{
    public function __construct(
        private FilesystemInterface $mapGalleryFilesystem,
        private FilterService $filterService,
        private Connection $connection,
    ) {
    }

    public function add(Media $media): void
    {
        $this->storeMediaInDatabase($media);
        $this->storeMediaOnFileSystem($media);
        $this->filterService->warmUpCache($media->path(), 'thumbnail');
        $this->filterService->warmUpCache($media->path(), 'preview');
    }

    private function storeMediaOnFileSystem(Media $asset): void
    {
        $isWritten = $this->mapGalleryFilesystem->write(
            $asset->path(),
            $asset->content()
        );

        if (!$isWritten) {
            throw new \LogicException("You cannot add this medium {$asset->path()} to the map gallery");
        }
    }

    private function storeMediaInDatabase(Media $asset): void
    {
        try {
            $this->connection->executeQuery(
                'INSERT INTO asset (path, "mapId", filename, width, height) VALUES (:path, :mapId, :filename, :width, :height)',
                $asset->toState()
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }
    }
}
