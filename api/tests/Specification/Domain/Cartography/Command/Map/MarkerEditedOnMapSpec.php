<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerName;
use MyMaps\Domain\Cartography\Command\Map\MarkerEditedOnMap;
use MyMaps\Libraries\MessageBus\Command\Event;
use PhpSpec\ObjectBehavior;

class MarkerEditedOnMapSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new MapId('4b9e7d68-8877-4c76-9a66-1f266ab6170c'),
            new MarkerId('poi.21344567'),
            new MarkerName('Bubar'),
            new Address('5 Rue Louis Blanc, 44200 Nantes'),
            MarkerCategories::fromCodes('bar'),
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerEditedOnMap::class);
    }

    function it is an event()
    {
        $this->shouldImplement(Event::class);
    }
}
