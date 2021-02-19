<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Creation;

use MyMaps\Domain\Cartography\Command\Map\Map;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class CreateMapHandler
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    public function __invoke(CreateMap $command): void
    {
        $map = Map::create(
            $command->mapId(),
            $command->cartographer(),
            $command->mane(),
            $command->description(),
            $command->cartographersAllowedToEditMap()
        );

        $this->maps->add($map);
    }
}
