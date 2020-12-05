<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map\UseCase;

use MyMaps\Domain\Cartography\Query\Map\Maps;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class GetCartographerMapsHandler
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    public function __invoke(GetCartographerMaps $query): ReadModel
    {
        return $this->maps->findByCartographer($query->username());
    }
}
