<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\Icon;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\MarkerAddedToMap;
use MyMaps\Libraries\MessageBus\Command\Event;
use PhpSpec\ObjectBehavior;

class MarkerAddedToMapSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new MarkerId('poi.21344567'),
            new Icon('marker'),
            new Location(23.252353245, 43.5432563457)
        );
    }

    function it is an event()
    {
        $this->shouldImplement(Event::class);
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerAddedToMap::class);
    }
}
