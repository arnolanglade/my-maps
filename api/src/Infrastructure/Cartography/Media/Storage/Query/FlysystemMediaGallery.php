<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Media\Storage\Query;

use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Service\FilterService;
use MyMaps\Domain\Cartography\Query\Media\Medium;
use MyMaps\Domain\Cartography\Query\Media\MediaGallery;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

class FlysystemMediaGallery implements MediaGallery
{
    public function __construct(
        private FilterService $filterService,
        private FilesystemInterface $mediaCacheFilesystem,
    ) {
    }

    public function open(string $mapId, string $filter, string $fileName): ReadModel
    {
        $mediaPath = "maps/{$mapId}/{$fileName}";
        $this->filterService->warmUpCache($mediaPath, $filter);

        $filteredMediaPath = "/cache/$filter/$mediaPath";
        if (false === $content = $this->mediaCacheFilesystem->readStream($filteredMediaPath)) {
            throw new \LogicException("You cannot open the medium {$filteredMediaPath}");
        }
        if (false === $mimeType = $this->mediaCacheFilesystem->getMimetype($filteredMediaPath)) {
            throw new \LogicException("You cannot open the medium {$filteredMediaPath}");
        }
        if (false === $fileSize = $this->mediaCacheFilesystem->getSize($filteredMediaPath)) {
            throw new \LogicException("You cannot open the medium {$filteredMediaPath}");
        }

        return new Medium(
            $mimeType,
            $fileSize,
            $content,
        );
    }
}
