<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Map;

final class MapCreated
{
    private string $name;
    private string $mapId;

    public function __construct(string $mapId, string $name)
    {
        $this->name = $name;
        $this->mapId = $mapId;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function mane(): string
    {
        return $this->name;
    }
}
