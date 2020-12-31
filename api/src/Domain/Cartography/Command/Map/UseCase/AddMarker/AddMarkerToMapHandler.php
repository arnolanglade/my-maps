<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker;

use MyMaps\Domain\Cartography\Command\Category\Categories;
use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class AddMarkerToMapHandler
{
    private Maps $maps;
    private Categories $categories;

    public function __construct(Maps $maps, Categories $categories)
    {
        $this->maps = $maps;
        $this->categories = $categories;
    }

    public function __invoke(AddMarkerToMap $command): void
    {
        foreach ($command->categories() as $category) {
            $category = Category::fromCode($category);
            $this->categories->add($category);
        }

        $map = $this->maps->get(new MapId($command->mapId()));
        $map->addMarker(
            $command->markerId(),
            $command->icon(),
            $command->latitude(),
            $command->longitude(),
            $command->name(),
            $command->address(),
            $command->categories()
        );

        $this->maps->add($map);
    }
}
