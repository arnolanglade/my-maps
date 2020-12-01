<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use PhpSpec\ObjectBehavior;

class LocationSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(-1.5759145, 47.2116391);
    }

    function it is initializable()
    {
        $this->shouldHaveType(Location::class);
    }

    function it raises an error if the latitude and longitude is invalid()
    {
        $this->shouldThrow(\OutOfRangeException::class)->during('__construct', [-181, -91]);
        $this->shouldThrow(\OutOfRangeException::class)->during('__construct', [181, 91]);
    }

    function it turns coordinate to array()
    {
        $this->toArray()->shouldReturn([
            'latitude' => -1.5759145,
            'longitude' => 47.2116391,
        ]);
    }
}
