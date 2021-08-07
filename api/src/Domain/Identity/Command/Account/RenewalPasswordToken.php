<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

final class RenewalPasswordToken implements \Stringable
{
    public function __construct(private string $token)
    {
    }

    public function __toString(): string
    {
        return $this->token;
    }
}
