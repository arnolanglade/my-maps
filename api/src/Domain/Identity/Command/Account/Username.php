<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

final class Username implements \Stringable
{
    private string $username;

    public function __construct(string $username)
    {
        if (\strlen($username) < 3) {
            throw new \InvalidArgumentException('The username is too short, it should contains at least 3 characters');
        }

        $this->username = $username;
    }

    public function __toString(): string
    {
        return $this->username;
    }
}
