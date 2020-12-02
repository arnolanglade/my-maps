<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class AddMarkerToMapHandler
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    public function __invoke(AddMarkerToMap $command): void
    {
        $map = $this->maps->get(new MapId($command->mapId()));
        $map->addMarker(
            $command->markerId(),
            $command->icon(),
            $command->latitude(),
            $command->longitude(),
            $command->placeName(),
            $command->placeAddress(),
            $command->placeCategories()
        );

        $this->maps->add($map);
    }
}
