<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class Cartographer implements ReadModel
{
    private string $username;

    public function __construct(string $username)
    {
        $this->username = $username;
    }

    public function normalize(): array
    {
        return [
            'username' => $this->username,
        ];
    }

    public function hasSameState(Cartographer $cartographer): bool
    {
        return md5(serialize($this)) === md5(serialize($cartographer));
    }
}
