<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Query;

use League\Flysystem\FileNotFoundException;
use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Exception\Binary\Loader\NotLoadableException;
use Liip\ImagineBundle\Service\FilterService;
use MyMaps\Domain\Cartography\Query\Asset\Asset;
use MyMaps\Domain\Cartography\Query\Asset\OpenAsset;
use MyMaps\Domain\Cartography\Query\Asset\UnknownAsset;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

class FlysystemOpenAsset implements OpenAsset
{
    public function __construct(
        private FilterService $filterService,
        private FilesystemInterface $assetCacheFilesystem,
    ) {
    }

    public function __invoke(string $mapId, string $filter, string $fileName): ReadModel
    {
        $assetPath = "maps/{$mapId}/{$fileName}";
        $filteredAssetPath = "/cache/$filter/$assetPath";

        try {
            $this->filterService->warmUpCache($assetPath, $filter);
        } catch (NotLoadableException) {
            throw UnknownAsset::withAssetId($mapId);
        }

        try {
            if (false === $content = $this->assetCacheFilesystem->readStream($filteredAssetPath)) {
                throw UnknownAsset::withAssetId($mapId);
            }
            if (false === $mimeType = $this->assetCacheFilesystem->getMimetype($filteredAssetPath)) {
                throw UnknownAsset::withAssetId($mapId);
            }
            if (false === $fileSize = $this->assetCacheFilesystem->getSize($filteredAssetPath)) {
                throw UnknownAsset::withAssetId($mapId);
            }
        } catch (FileNotFoundException) {
            throw UnknownAsset::withAssetId($mapId);
        }

        return new Asset(
            $mimeType,
            $fileSize,
            $content,
        );
    }
}
