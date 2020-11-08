<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account;

final class Username
{
    private $username;

    public function __construct(string $username)
    {
        if (\strlen($username) < 3) {
            throw new \InvalidArgumentException('The usernma is too short, it should contains at least 3 characters');
        }
        $this->username = $username;
    }

    public function __toString(): string
    {
        return $this->username;
    }
}
