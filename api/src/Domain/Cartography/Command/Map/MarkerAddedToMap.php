<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\Icon;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Libraries\MessageBus\Command\Event;

final class MarkerAddedToMap implements Event
{
    private MarkerId $markerId;
    private Icon $icon;
    private Location $location;

    public function __construct(
        MarkerId $markerId,
        Icon $icon,
        Location $location
    ) {
        $this->markerId = $markerId;
        $this->icon = $icon;
        $this->location = $location;
    }

    public function markerId(): MarkerId
    {
        return $this->markerId;
    }

    public function icon(): Icon
    {
        return $this->icon;
    }

    public function location(): Location
    {
        return $this->location;
    }
}
