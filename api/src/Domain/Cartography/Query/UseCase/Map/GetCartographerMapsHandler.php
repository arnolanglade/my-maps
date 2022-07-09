<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\Map;

use MyMaps\Domain\Cartography\Query\Map\FindCartographerMaps;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class GetCartographerMapsHandler
{
    public function __construct(private FindCartographerMaps $findByCartographer)
    {
    }

    public function __invoke(GetCartographerMaps $query): ReadModel
    {
        return ($this->findByCartographer)($query->username);
    }
}
