<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Rename;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class RenameMapHandler
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    public function __invoke(RenameMap $command): void
    {
        $map = $this->maps->get(new MapId($command->mapId()));
        $map->rename($command->newMapName());

        $this->maps->add($map);
    }
}
