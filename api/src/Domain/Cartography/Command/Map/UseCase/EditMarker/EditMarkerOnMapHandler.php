<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Categories;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Category;
use MyMaps\Domain\Cartography\Command\MarkerCategory\CategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\UnknownCategory;

final class EditMarkerOnMapHandler
{
    public function __construct(
        private Maps $maps,
        private Categories $categories
    ) {
    }

    public function __invoke(EditMarkerOnMap $command): void
    {
        foreach ($command->categories() as $categoryCode) {
            try {
                $this->categories->get(new CategoryCode($categoryCode));
            } catch (UnknownCategory) {
                $category = Category::fromCode($categoryCode);
                $this->categories->add($category);
            }
        }

        $map = $this->maps->get(new MapId($command->mapId()));

        $map->editMarker(
            $command->markerId(),
            $command->name(),
            $command->address(),
            $command->description(),
            $command->link(),
            $command->latitude(),
            $command->longitude(),
            $command->categories(),
            $command->hideOnMapAccessibleThroughLink(),
        );

        $this->maps->add($map);
    }
}
