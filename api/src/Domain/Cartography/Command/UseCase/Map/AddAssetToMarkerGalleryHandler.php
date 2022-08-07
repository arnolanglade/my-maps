<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class AddAssetToMarkerGalleryHandler
{
    public function __construct(
        private Maps $maps,
    ) {
    }

    public function __invoke(AddAssetToMarkerGallery $command): void
    {
        $map = $this->maps->get(new MapId($command->mapId));

        $map->addAssetsToMarkerGallery(
            $command->assetId,
            $command->markerId,
            $command->mapId,
            $command->filename,
            $command->content,
            $command->cartographer,
            $command->exifData
        );

        $this->maps->add($map);
    }
}
