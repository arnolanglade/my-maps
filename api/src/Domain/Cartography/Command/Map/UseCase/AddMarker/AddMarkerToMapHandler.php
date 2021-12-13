<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategories;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategory;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\UnknownMarkerCategory;

final class AddMarkerToMapHandler
{
    public function __construct(
        private Maps $maps,
        private MarkerCategories $categories
    ) {
    }

    public function __invoke(AddMarkerToMap $command): void
    {
        foreach ($command->categories() as $categoryCode) {
            try {
                $this->categories->get(new MarkerCategoryCode($categoryCode));
            } catch (UnknownMarkerCategory) {
                $category = MarkerCategory::fromCode($categoryCode);
                $this->categories->add($category);
            }
        }

        $map = $this->maps->get(new MapId($command->mapId()));
        $map->addMarker(
            $command->markerId(),
            $command->cartographer(),
            $command->mapboxId(),
            $command->latitude(),
            $command->longitude(),
            $command->name(),
            $command->address(),
            $command->description(),
            $command->link(),
            $command->categories(),
            $command->hideOnMapAccessibleThroughLink(),
            'now',
        );

        $this->maps->add($map);
    }
}
