<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

final class Role
{
    private bool $isAdmin;

    public function __construct(bool $isAdmin)
    {
        $this->isAdmin = $isAdmin;
    }

    public static function user(): self
    {
        return new self(false);
    }

    public static function admin(): self
    {
        return new self(true);
    }

    /**
     * @return string[]
     */
    public function toSymfonyRole(): array
    {
        return $this->isAdmin ? ['ROLE_USER', 'ROLE_ADMINISTRATOR'] : ['ROLE_USER'];
    }

    public function __toString(): string
    {
        return $this->isAdmin ? '1' : '0';
    }
}
