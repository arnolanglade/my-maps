<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Edition;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class EditMapHandler
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    public function __invoke(EditMap $command): void
    {
        $map = $this->maps->get(new MapId($command->mapId()));
        $map->edit(
            $command->name(),
            $command->description(),
            $command->cartographersAllowedToEditMap()
        );

        $this->maps->add($map);
    }
}
