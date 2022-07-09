<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface GetMap
{
    /**
     * @throws \LogicException
     * @throws UnknownMap
     */
    public function __invoke(string $mapId, string $cartographer, bool $accessibleThroughLink): ReadModel;
}
