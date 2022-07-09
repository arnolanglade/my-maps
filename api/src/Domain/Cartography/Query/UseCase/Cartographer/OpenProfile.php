<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\Cartographer;

use MyMaps\Libraries\MessageBus\Query\Query;

final class OpenProfile implements Query
{
    public function __construct(public string $username)
    {
    }
}
