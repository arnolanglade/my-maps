<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Edition;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class EditMapHandler
{
    public function __construct(private Maps $maps)
    {
    }

    public function __invoke(EditMap $command): void
    {
        $map = $this->maps->get(new MapId($command->mapId()));
        $map->edit(
            $command->name(),
            $command->description(),
            $command->cartographersAllowedToEditMap(),
            $command->accessibleThroughLink(),
            $command->tag()
        );

        $this->maps->add($map);
    }
}
