<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Libraries\MessageBus\Command\Event;

final class MapCreated implements Event
{
    public function __construct(
        private MapId $mapId,
        private MapName $name,
        private Description $description,
        private CartographersAllowedToEditMap $cartographersAllowedToEditMap
    ) {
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

    public function cartographersAllowedToEditMap(): CartographersAllowedToEditMap
    {
        return $this->cartographersAllowedToEditMap;
    }
}
