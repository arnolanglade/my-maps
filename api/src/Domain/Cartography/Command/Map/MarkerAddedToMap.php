<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\HideOnMapAccessibleThroughLink;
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
    public function __construct(
        private MapId $mapId,
        private MarkerId $markerId,
        private MapboxId $mapboxId,
        private MarkerName $name,
        private Address $address,
        private MarkerDescription $description,
        private Link $link,
        private Location $location,
        private MarkerCategories $newCategories,
        private HideOnMapAccessibleThroughLink $hideOnMapAccessibleThroughLink,
    ) {
    }

    public function mapId(): MapId
    {
        return $this->mapId;
    }

    public function markerId(): MarkerId
    {
        return $this->markerId;
    }

    public function mapboxId(): MapboxId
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

    public function hideOnMapAccessibleThroughLink(): HideOnMapAccessibleThroughLink
    {
        return $this->hideOnMapAccessibleThroughLink;
    }
}
