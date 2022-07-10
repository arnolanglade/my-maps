<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Libraries\MessageBus\Command\Event;

final class MapCreated implements Event
{
    public function __construct(
        public MapId $mapId,
        public Username $addedBy,
        public MapName $name,
        public Description $description,
        public CartographersAllowedToEditMap $cartographersAllowedToEditMap,
        public AccessibleThroughLink $accessibleThroughLink,
        public Tag $tag,
    ) {
    }
}
