<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\UseCase\Cartographer;

use MyMaps\Libraries\MessageBus\Query\Query;

final class GetAllCartographersDataGridRows implements Query
{
    public function __construct(private string $username)
    {
    }

    public function username(): string
    {
        return $this->username;
    }
}
