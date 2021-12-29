<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Asset\Storage\Query;

use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Service\FilterService;
use MyMaps\Domain\Cartography\Query\Asset\Asset;
use MyMaps\Domain\Cartography\Query\Asset\OpenAssetQuery;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

class FlysystemOpenAssetQuery implements OpenAssetQuery
{
    public function __construct(
        private FilterService $filterService,
        private FilesystemInterface $assetCacheFilesystem,
    ) {
    }

    public function open(string $mapId, string $filter, string $fileName): ReadModel
    {
        $assetPath = "maps/{$mapId}/{$fileName}";
        $this->filterService->warmUpCache($assetPath, $filter);

        $filteredAssetPath = "/cache/$filter/$assetPath";
        if (false === $content = $this->assetCacheFilesystem->readStream($filteredAssetPath)) {
            throw new \LogicException("You cannot open the asset {$filteredAssetPath}");
        }
        if (false === $mimeType = $this->assetCacheFilesystem->getMimetype($filteredAssetPath)) {
            throw new \LogicException("You cannot open the asset {$filteredAssetPath}");
        }
        if (false === $fileSize = $this->assetCacheFilesystem->getSize($filteredAssetPath)) {
            throw new \LogicException("You cannot open the asset {$filteredAssetPath}");
        }

        return new Asset(
            $mimeType,
            $fileSize,
            $content,
        );
    }
}
