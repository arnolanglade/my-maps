<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use PhpSpec\ObjectBehavior;

class MapIdSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('03a368d5-85b2-46cf-a860-ab22101827d8');
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapId::class);
    }


    function it raises an error if the given id is not valid()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('__construct', ['']);
    }

    function it checks if an id is equal to another()
    {
        $this->equals($this)->shouldReturn(true);
        $this->equals(new MapId('c011063b-f183-4977-9d0f-e1bcd255d018'))->shouldReturn(false);
    }

    function it turns itself into a string()
    {
        $this->__toString()->shouldReturn('03a368d5-85b2-46cf-a860-ab22101827d8');
    }
}
