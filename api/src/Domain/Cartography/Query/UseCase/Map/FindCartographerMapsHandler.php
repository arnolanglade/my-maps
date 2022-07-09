<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\Map;

use MyMaps\Domain\Cartography\Query\Map\FindMapsByCartographer;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class FindCartographerMapsHandler
{
    public function __construct(private FindMapsByCartographer $findByCartographer)
    {
    }

    public function __invoke(FindCartographerMaps $query): ReadModel
    {
        return ($this->findByCartographer)($query->username);
    }
}
