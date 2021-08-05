<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

final class AccountId implements \Stringable
{
    private string $uuid;

    public function __construct(string $uuid)
    {
        $uuid = str_replace(['urn:', 'uuid:', '{', '}'], '', $uuid);

        if (
            '00000000-0000-0000-0000-000000000000' != $uuid &&
            !\Safe\preg_match('/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/', $uuid)
        ) {
            throw new \InvalidArgumentException("The given uuid $uuid is invalid");
        }

        $this->uuid = $uuid;
    }

    public function equals(AccountId $accountId): bool
    {
        return $this->uuid === $accountId->uuid;
    }

    public function __toString(): string
    {
        return $this->uuid;
    }
}
