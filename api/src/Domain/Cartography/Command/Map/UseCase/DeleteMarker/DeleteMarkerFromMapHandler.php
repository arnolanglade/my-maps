<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\DeleteMarker;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;

final class DeleteMarkerFromMapHandler
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    public function __invoke(DeleteMarkerFromMap $command): void
    {
        $map = $this->maps->get(new MapId($command->mapId()));

        $map->deleteMarker(new MarkerId($command->markerId()));

        $this->maps->add($map);
    }
}
