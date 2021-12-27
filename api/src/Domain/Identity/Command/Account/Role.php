<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

final class Role implements \Stringable
{
    private const ROLE_USER = 'ROLE_USER';
    private const ROLE_ADMIN = 'ROLE_ADMIN';
    private const ROLE_PREMIUM_USER = 'ROLE_PREMIUM_USER';

    public function __construct(private string $role)
    {
        if (!\in_array($this->role, [self::ROLE_ADMIN, self::ROLE_USER, self::ROLE_PREMIUM_USER])) {
            throw new \InvalidArgumentException('The given role does not exit');
        }
    }

    public static function user(): self
    {
        return new self(self::ROLE_USER);
    }

    public static function admin(): self
    {
        return new self(self::ROLE_ADMIN);
    }

    public function isAdmin(): bool
    {
        return self::ROLE_ADMIN === $this->role;
    }

    /**
     * @return string[]
     */
    public function toSymfonyRole(): array
    {
        return [$this->role];
    }

    public function __toString(): string
    {
        return $this->role;
    }
}
