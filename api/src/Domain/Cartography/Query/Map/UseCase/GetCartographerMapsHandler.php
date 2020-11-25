<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map\UseCase;

use MyMaps\Domain\Cartography\Query\Map\FindMapsByCartographer;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class GetCartographerMapsHandler
{
    private FindMapsByCartographer $maps;

    public function __construct(FindMapsByCartographer $maps)
    {
        $this->maps = $maps;
    }

    public function __invoke(GetCartographerMaps $query): ReadModel
    {
        return ($this->maps)($query->username());
    }
}
