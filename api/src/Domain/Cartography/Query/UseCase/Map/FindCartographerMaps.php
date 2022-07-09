<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\Map;

use MyMaps\Libraries\MessageBus\Query\Query;

final class FindCartographerMaps implements Query
{
    public function __construct(public string $username)
    {
    }
}
