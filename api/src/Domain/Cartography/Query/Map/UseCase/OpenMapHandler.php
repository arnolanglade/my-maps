<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map\UseCase;

use MyMaps\Domain\Cartography\Query\Map\Map;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenMapHandler
{
    public function __invoke(OpenMap $query): ReadModel
    {
        return new Map('', '');
    }
}
