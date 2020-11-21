<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\UnknownMap;
use PhpSpec\ObjectBehavior;

class UnknownMapSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(UnknownMap::class);
    }

    function it is an exception()
    {
        $this->shouldHaveType(\Exception::class);
    }

    function it builds itself from an map identifier()
    {
        $this::withId(new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'))
            ->getMessage()
            ->shouldReturn("There is no map with the id 'e9a01a8a-9d40-476e-a946-06b159cd484a'");
    }
}
