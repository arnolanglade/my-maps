<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class MapboxId implements \Stringable
{
    public function __construct(private string $mapboxId)
    {
    }

    public function equals(MapboxId $mapboxId): bool
    {
        return $this->mapboxId === $mapboxId->mapboxId;
    }

    public function __toString(): string
    {
        return $this->mapboxId;
    }
}
