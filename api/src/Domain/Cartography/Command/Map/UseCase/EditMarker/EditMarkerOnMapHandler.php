<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker;

use MyMaps\Domain\Cartography\Command\Category\Categories;
use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use MyMaps\Domain\Cartography\Command\Category\UnknownCategory;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class EditMarkerOnMapHandler
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    public function __invoke(EditMarkerOnMap $command): void
    {
//        $map = $this->maps->get(new MapId($command->mapId()));
//        $map->addMarker(
//            $command->markerId(),
//            $command->latitude(),
//            $command->longitude(),
//            $command->name(),
//            $command->address(),
//            $command->categories()
//        );
//
//        $this->maps->add($map);
    }
}
