<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\Link;
use MyMaps\Domain\Cartography\Command\Map\Marker\MapboxId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerDescription;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerName;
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
            new MapId('4b9e7d68-8877-4c76-9a66-1f266ab6170c'),
            new MarkerId('7217755e-f691-43c2-9b6f-1aab6c043aa1'),
            new MapboxId('poi.21344567'),
            new MarkerName('Bubar'),
            new Address('5 Rue Louis Blanc, 44200 Nantes'),
            new MarkerDescription('marker description'),
            new Link('http://url.com'),
            new Location(23.252353245, 43.5432563457),
            MarkerCategories::fromCodes('bar'),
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
