<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class HideOnMapAccessibleThroughLink
{
    public function __construct(
        private bool $value,
    ) {
    }

    public function toState(): bool
    {
        return $this->value;
    }
}
