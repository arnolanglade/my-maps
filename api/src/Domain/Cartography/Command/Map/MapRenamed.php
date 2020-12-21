<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Libraries\MessageBus\Command\Event;

final class MapRenamed implements Event
{
    private MapId $mapId;
    private MapName $newMapName;
    private MapName $oldMapName;

    public function __construct(
        MapId $mapId,
        MapName $newMapName,
        MapName $oldMapName
    ) {
        $this->mapId = $mapId;
        $this->newMapName = $newMapName;
        $this->oldMapName = $oldMapName;
    }

    public function mapId(): MapId
    {
        return $this->mapId;
    }

    public function newMapName(): MapName
    {
        return $this->newMapName;
    }

    public function oldMapName(): MapName
    {
        return $this->oldMapName;
    }
}
