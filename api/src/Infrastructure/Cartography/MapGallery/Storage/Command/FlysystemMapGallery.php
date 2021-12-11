<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Command;

use League\Flysystem\FilesystemOperator;
use MyMaps\Domain\Cartography\Command\MapGallery\MapGallery;
use MyMaps\Domain\Cartography\Command\MapGallery\Media;

class FlysystemMapGallery implements MapGallery
{
    public function __construct(
        private FilesystemOperator $mapGalleryFilesystem,
    ) {
    }

    public function add(Media $media): void
    {
        try {
            $this->mapGalleryFilesystem->write(
                $media->path(),
                $media->content()
            );
        } catch (\Throwable $e) {
            throw new \LogicException("You cannot add this medium {$media->path()} to the map gallery", 0, $e);
        }
    }
}
