<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class MarkerName
{
    private string $name;

    public function __construct(string $name)
    {
        $this->name = $name;
    }

    public function __toString(): string
    {
        return $this->name;
    }
}
