<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Query;

use League\Flysystem\FilesystemOperator;
use MyMaps\Domain\Cartography\Query\MapGallery\MapGallery;
use MyMaps\Domain\Cartography\Query\MapGallery\Media;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

class FlysystemMapGallery implements MapGallery
{
    public function __construct(
        private FilesystemOperator $mapGalleryFilesystem,
    ) {
    }

    public function open(string $mapId, string $fileName): ReadModel
    {
        $path = "maps/{$mapId}/{$fileName}";
        $content = $this->mapGalleryFilesystem->readStream($path);
        $mimeType = $this->mapGalleryFilesystem->mimeType($path);
        $fileSize = $this->mapGalleryFilesystem->fileSize($path);

        return new Media(
            $mimeType,
            $fileSize,
            $content,
        );
    }
}
