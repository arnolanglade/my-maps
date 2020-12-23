<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\MapName;
use MyMaps\Domain\Cartography\Command\Map\MapRenamed;
use MyMaps\Libraries\MessageBus\Command\Event;
use PhpSpec\ObjectBehavior;

class MapRenamedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
            new MapName('new map'),
            new MapName('old map')
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapRenamed::class);
    }

    function it is an event()
    {
        $this->shouldImplement(Event::class);
    }
}
