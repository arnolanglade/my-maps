<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase;

use MyMaps\Domain\Cartography\Command\Asset\Asset;
use MyMaps\Domain\Cartography\Command\Asset\AssetGallery;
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
        $map = $this->maps->get(new MapId($command->mapId()));
        $map->addAssetsToMapGallery($command->assetId());
        $this->maps->add($map);

        $asset = Asset::create(
            $command->assetId(),
            $command->mapId(),
            $command->fileName(),
            $command->width(),
            $command->height(),
            $command->content(),
            $command->cartographer(),
            $command->tookAt(),
        );

        $this->mapGallery->add($asset);
    }
}
