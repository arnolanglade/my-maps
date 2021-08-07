<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class MarkerDescription implements \Stringable
{
    public function __construct(private string $description)
    {
    }

    public function __toString(): string
    {
        return $this->description;
    }
}
