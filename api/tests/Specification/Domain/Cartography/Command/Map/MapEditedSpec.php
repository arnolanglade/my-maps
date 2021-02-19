<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\CartographersAllowedToEditMap;
use MyMaps\Domain\Cartography\Command\Map\Description;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\MapName;
use MyMaps\Domain\Cartography\Command\Map\MapEdited;
use MyMaps\Libraries\MessageBus\Command\Event;
use PhpSpec\ObjectBehavior;

class MapEditedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
            new MapName('new map'),
            new Description('description map'),
            new CartographersAllowedToEditMap(['Pepito'])
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapEdited::class);
    }

    function it is an event()
    {
        $this->shouldImplement(Event::class);
    }
}
