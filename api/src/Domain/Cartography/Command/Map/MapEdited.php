<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Libraries\MessageBus\Command\Event;

final class MapEdited implements Event
{
    public function __construct(
        private MapId $mapId,
        private MapName $mapName,
        private Description $description,
        private CartographersAllowedToEditMap $cartographersAllowedToEditMap
    ) {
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

    public function cartographersAllowedToEditMap(): CartographersAllowedToEditMap
    {
        return $this->cartographersAllowedToEditMap;
    }
}
