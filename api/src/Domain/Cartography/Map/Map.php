<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Map;

use MyMaps\Libraries\MessageBus\PrivateMessageRecorderCapabilities;

final class Map
{
    use PrivateMessageRecorderCapabilities;

    private string $mapId;
    private string $name;

    public function __construct(string $mapId, string $name)
    {
        $this->mapId = $mapId;
        $this->name = $name;

        $this->recordEvent(new MapCreated($mapId, $name));
    }

    public static function create(string $mapId, string $mapName)
    {
        return new self($mapId, $mapName);
    }

    public function hasSameState(Map $map): bool
    {
        return md5(serialize([
                'mapId' => (string) $this->mapId,
                'name' => (string) $this->name,
            ])) === md5(serialize([
                'mapId' => (string) $map->mapId,
                'name' => (string) $map->name,
            ]));
    }
}
