<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Libraries\MessageBus\Command\Event;

final class MapEdited implements Event
{
    public function __construct(
        public MapId $mapId,
        public MapName $mapName,
        public Description $description,
        public CartographersAllowedToEditMap $cartographersAllowedToEditMap,
        public Tag $tag,
        public AccessibleThroughLink $accessibleThroughLink,
    ) {
    }
}
