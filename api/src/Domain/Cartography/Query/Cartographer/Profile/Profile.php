<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer\Profile;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class Profile implements ReadModel
{
    private string $username;
    private string $email;

    public function __construct(string $username, string $email)
    {
        $this->username = $username;
        $this->email = $email;
    }

    public function hasSameState(Profile $profile): bool
    {
        return md5(serialize($this)) === md5(serialize($profile));
    }

    public function normalize(): array
    {
        return [];
    }
}
