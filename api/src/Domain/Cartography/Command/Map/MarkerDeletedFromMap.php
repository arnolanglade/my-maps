<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Libraries\MessageBus\Command\Event;

final class MarkerDeletedFromMap implements Event
{
    private MapId $mapId;
    private MarkerId $markerId;

    public function __construct(MapId $mapId, MarkerId $markerId)
    {
        $this->mapId = $mapId;
        $this->markerId = $markerId;
    }

    public function mapId(): MapId
    {
        return $this->mapId;
    }

    public function markerId(): MarkerId
    {
        return $this->markerId;
    }
}
