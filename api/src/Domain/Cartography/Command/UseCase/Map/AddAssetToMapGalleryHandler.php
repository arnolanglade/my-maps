<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map;

use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;
use MyMaps\Domain\Cartography\Command\Map\Asset\AssetGallery;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class AddAssetToMapGalleryHandler
{
    public function __construct(
        private AssetGallery $mapGallery,
        private Maps $maps,
    ) {
    }

    public function __invoke(AddAssetToMapGallery $command): void
    {
        $map = $this->maps->get(new MapId($command->mapId));
        $map->addAssetsToMapGallery($command->assetId);
        $this->maps->add($map);

        $asset = Asset::create(
            $command->assetId,
            $command->mapId,
            $command->filename,
            $command->content,
            $command->cartographer,
            $command->exifData
        );

        $this->mapGallery->add($asset);
    }
}
