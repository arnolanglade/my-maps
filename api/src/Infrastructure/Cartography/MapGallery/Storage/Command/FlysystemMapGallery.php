<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Command;

use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Service\FilterService;
use MyMaps\Domain\Cartography\Command\MapGallery\MapGallery;
use MyMaps\Domain\Cartography\Command\MapGallery\Media;

class FlysystemMapGallery implements MapGallery
{
    public function __construct(
        private FilesystemInterface $mapGalleryFilesystem,
        private FilterService $filterService,
    ) {
    }

    public function add(Media $media): void
    {
        $isWritten = $this->mapGalleryFilesystem->write(
            $media->path(),
            $media->content()
        );

        $this->filterService->warmUpCache($media->path(), 'thumbnail');
        $this->filterService->warmUpCache($media->path(), 'preview');

        if (!$isWritten) {
            throw new \LogicException("You cannot add this medium {$media->path()} to the map gallery");
        }
    }
}
