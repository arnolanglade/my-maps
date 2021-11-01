<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Creation;

use MyMaps\Domain\Cartography\Command\Map\Map;
use MyMaps\Domain\Cartography\Command\Map\Maps;

final class CreateMapHandler
{
    public function __construct(private Maps $maps)
    {
    }

    public function __invoke(CreateMap $command): void
    {
        $map = Map::create(
            $command->mapId(),
            $command->cartographer(),
            $command->mane(),
            $command->description(),
            $command->cartographersAllowedToEditMap(),
            $command->accessibleThroughLink(),
            $command->tag(),
        );

        $this->maps->add($map);
    }
}
