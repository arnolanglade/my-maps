<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Libraries\MessageBus\Command\Event;

final class MarkerDeletedFromMap implements Event
{
    public function __construct(
        public MapId $mapId,
        public MarkerId $markerId
    ) {
    }
}
