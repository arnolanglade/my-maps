<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

final class RenewalPasswordToken
{
    private string $token;

    public function __construct(string $token)
    {
        $this->token = $token;
    }

    public function __toString(): string
    {
        return $this->token;
    }
}
