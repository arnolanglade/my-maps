<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\Map;

use MyMaps\Domain\Cartography\Query\Map\GetMap;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenMapHandler
{
    public function __construct(private GetMap $getMap)
    {
    }

    public function __invoke(OpenMap $query): ReadModel
    {
        return ($this->getMap)($query->mapId, $query->cartographer, $query->accessibleThroughLink);
    }
}
