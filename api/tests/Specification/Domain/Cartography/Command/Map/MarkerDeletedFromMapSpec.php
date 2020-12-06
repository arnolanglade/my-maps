<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\MarkerDeletedFromMap;
use MyMaps\Libraries\MessageBus\Command\Event;
use PhpSpec\ObjectBehavior;

class MarkerDeletedFromMapSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new MapId('f69e052b-a7ff-4db5-b328-b48558bf4027'), new MarkerId('poi.4213426543'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerDeletedFromMap::class);
    }

    function it is an event()
    {
        $this->shouldImplement(Event::class);
    }
}
