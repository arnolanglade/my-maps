<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker;
use PhpSpec\ObjectBehavior;

class MarkerSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            'poi.21344567',
            'marker',
            23.252353245,
            43.5432563457
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(Marker::class);
    }
}
