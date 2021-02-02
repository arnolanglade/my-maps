<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

final class Role
{
    public static function administrator(): self
    {
        return new self();
    }

    public static function cartographer(): self
    {
        return new self();
    }

    public function __toString(): string
    {
        return '';
    }
}
