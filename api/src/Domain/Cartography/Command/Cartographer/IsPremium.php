<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

use JetBrains\PhpStorm\Pure;

final class IsPremium
{
    public function __construct(
        private bool $value,
    ) {
    }

    #[Pure] public static function no(): self
    {
        return new self(false);
    }

    #[Pure] public static function yes(): self
    {
        return new self(true);
    }

    public function toState(): bool
    {
        return $this->value;
    }
}
