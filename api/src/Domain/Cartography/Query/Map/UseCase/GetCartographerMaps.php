<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map\UseCase;

final class GetCartographerMaps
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
