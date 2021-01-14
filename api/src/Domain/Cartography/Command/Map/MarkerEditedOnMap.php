<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\Name;
use MyMaps\Libraries\MessageBus\Command\Event;

final class MarkerEditedOnMap implements Event
{
    private MapId $mapId;
    private MarkerId $markerId;
    private Name $newName;
    private MarkerCategories $newCategories;

    public function __construct(
        MapId $mapId,
        MarkerId $markerId,
        Name $newName,
        MarkerCategories $newCategories
    ) {
        $this->mapId = $mapId;
        $this->markerId = $markerId;
        $this->newName = $newName;
        $this->newCategories = $newCategories;
    }

    public function mapId(): MapId
    {
        return $this->mapId;
    }

    public function markerId(): MarkerId
    {
        return $this->markerId;
    }

    public function newName(): Name
    {
        return $this->newName;
    }

    public function newCategories(): MarkerCategories
    {
        return $this->newCategories;
    }
}
