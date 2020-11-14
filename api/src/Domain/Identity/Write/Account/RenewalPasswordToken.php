<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account;

final class RenewalPasswordToken
{
    private string $token;

    public function __construct(string $token)
    {
        $this->token = $token;
    }

    public static function initialize(): self
    {
        return new self('');
    }

    public function generate(): void
    {
        $this->token = \uniqid();
    }

    public function isGenerated(): bool
    {
        return '' !== $this->token;
    }

    public function __toString(): string
    {
        return $this->token;
    }
}
