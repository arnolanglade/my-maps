<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class Icon
{
    private string $icon;

    public function __construct(string $icon)
    {
        $this->icon = $icon;
    }

    public function __toString(): string
    {
        return $this->icon;
    }
}
