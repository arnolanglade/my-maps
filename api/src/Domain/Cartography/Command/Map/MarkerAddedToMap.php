<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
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
        public MapId $mapId,
        public MarkerId $markerId,
        public MapboxId $mapboxId,
        public Username $addedBy,
        public MarkerName $name,
        public Address $address,
        public MarkerDescription $description,
        public Link $link,
        public Location $location,
        public MarkerCategories $newCategories,
        public HideOnMapAccessibleThroughLink $hideOnMapAccessibleThroughLink,
        public \DateTimeInterface $addedAt,
    ) {
    }
}
