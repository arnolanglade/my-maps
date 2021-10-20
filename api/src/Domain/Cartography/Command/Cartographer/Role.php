<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

final class Role implements \Stringable
{
    public function __construct(private bool $isAdmin)
    {
    }

    public static function administrator(): self
    {
        return new self(true);
    }

    public static function cartographer(): self
    {
        return new self(false);
    }

    public function __toString(): string
    {
        return $this->isAdmin ? '1' : '0';
    }
}
