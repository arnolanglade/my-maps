<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Libraries\MessageBus\Command\Event;

final class MapCreated implements Event
{
    private MapId $mapId;
    private MapName $name;
    private Description $description;
    private CartographerAllowedToEditMap $cartographerAllowedToEditMap;

    public function __construct(
        MapId $mapId,
        MapName $name,
        Description $description,
        CartographerAllowedToEditMap $cartographerAllowedToEditMap
    ) {
        $this->mapId = $mapId;
        $this->name = $name;
        $this->description = $description;
        $this->cartographerAllowedToEditMap = $cartographerAllowedToEditMap;
    }

    public function mapId(): MapId
    {
        return $this->mapId;
    }

    public function mane(): MapName
    {
        return $this->name;
    }

    public function description(): Description
    {
        return $this->description;
    }
}
