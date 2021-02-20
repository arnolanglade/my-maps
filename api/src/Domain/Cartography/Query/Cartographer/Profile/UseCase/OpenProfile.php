<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer\Profile\UseCase;

use MyMaps\Libraries\MessageBus\Query\Query;

final class OpenProfile implements Query
{
    private string $username;

    public function __construct(string $username)
    {
        $this->username = $username;
    }

    public function username(): string
    {
        return $this->username;
    }
}
