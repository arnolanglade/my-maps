<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Libraries\MessageBus\Command\Event;

final class MapEdited implements Event
{
    private MapId $mapId;
    private MapName $mapName;
    private Description $description;
    private CartographersAllowedToEditMap $cartographersAllowedToEditMap;

    public function __construct(
        MapId $mapId,
        MapName $mapName,
        Description $description,
        CartographersAllowedToEditMap $cartographersAllowedToEditMap
    ) {
        $this->mapId = $mapId;
        $this->mapName = $mapName;
        $this->description = $description;
        $this->cartographersAllowedToEditMap = $cartographersAllowedToEditMap;
    }

    public function mapId(): MapId
    {
        return $this->mapId;
    }

    public function mapName(): MapName
    {
        return $this->mapName;
    }

    public function description(): Description
    {
        return $this->description;
    }
}
