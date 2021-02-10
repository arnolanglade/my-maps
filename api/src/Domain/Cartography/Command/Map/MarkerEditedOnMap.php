<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerName;
use MyMaps\Libraries\MessageBus\Command\Event;

final class MarkerEditedOnMap implements Event
{
    private MapId $mapId;
    private MarkerId $markerId;
    private MarkerName $newName;
    private Address $address;
    private MarkerCategories $newCategories;

    public function __construct(
        MapId $mapId,
        MarkerId $markerId,
        MarkerName $newName,
        Address $address,
        MarkerCategories $newCategories
    ) {
        $this->mapId = $mapId;
        $this->markerId = $markerId;
        $this->newName = $newName;
        $this->address = $address;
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

    public function newName(): MarkerName
    {
        return $this->newName;
    }

    public function newCategories(): MarkerCategories
    {
        return $this->newCategories;
    }
}
