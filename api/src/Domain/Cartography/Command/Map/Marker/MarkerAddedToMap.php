<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\MapId;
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
