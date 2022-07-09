<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class AssociateAssetToMarkerGalleryHandler
{
    public function __construct(
        private Maps $maps,
    ) {
    }

    public function __invoke(AssociateAssetToMarkerGallery $command): void
    {
        $map = $this->maps->get(new MapId($command->mapId()));
        $map->associateAssetsToMarkerGallery($command->markerId(), $command->assets());
        $this->maps->add($map);
    }
}
