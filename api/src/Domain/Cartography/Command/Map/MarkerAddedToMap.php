<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\Link;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MapboxId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerDescription;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerName;
use MyMaps\Libraries\MessageBus\Command\Event;

final class MarkerAddedToMap implements Event
{
    private MapId $mapId;
    private MarkerId $markerId;
    private MapboxId $mapboxId;
    private MarkerName $name;
    private Address $address;
    private MarkerCategories $newCategories;
    private Link $link;
    private MarkerDescription $description;
    private Location $location;

    public function __construct(
        MapId $mapId,
        MarkerId $markerId,
        MapboxId $mapboxId,
        MarkerName $name,
        Address $address,
        MarkerDescription $description,
        Link $link,
        Location $location,
        MarkerCategories $newCategories
    ) {
        $this->mapId = $mapId;
        $this->markerId = $markerId;
        $this->mapboxId = $mapboxId;
        $this->name = $name;
        $this->address = $address;
        $this->description = $description;
        $this->link = $link;
        $this->location = $location;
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

    public function mapboxId(): MarkerId
    {
        return $this->mapboxId;
    }

    public function name(): MarkerName
    {
        return $this->name;
    }

    public function address(): Address
    {
        return $this->address;
    }

    public function description(): MarkerDescription
    {
        return $this->description;
    }

    public function link(): Link
    {
        return $this->link;
    }

    public function location(): Location
    {
        return $this->location;
    }

    public function newCategories(): MarkerCategories
    {
        return $this->newCategories;
    }
}
