<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class MapboxId
{
    private string $mapboxId;

    public function __construct(string $mapboxId)
    {
        $this->mapboxId = $mapboxId;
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
