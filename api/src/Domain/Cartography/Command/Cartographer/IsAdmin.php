<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

final class IsAdmin
{
    public function __construct(private bool $isAdmin)
    {
    }

    public static function yes(): self
    {
        return new self(true);
    }

    public static function no(): self
    {
        return new self(false);
    }

    public function toState(): bool
    {
        return $this->isAdmin;
    }
}
