<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase;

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
        $map = $this->maps->get(new MapId($command->mapId()));
        $map->addAssetsToMarkerGallery($command->markerId(), $command->assets());
        $this->maps->add($map);
    }
}
