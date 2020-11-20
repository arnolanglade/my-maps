<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Map\UseCase;

use MyMaps\Domain\Cartography\Map\Map;
use MyMaps\Domain\Cartography\Map\Maps;

final class CreateMapHandler
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    public function __invoke(CreateMap $command): void
    {
        $map = Map::create($command->mapId(), $command->mane());

        $this->maps->add($map);
    }
}
