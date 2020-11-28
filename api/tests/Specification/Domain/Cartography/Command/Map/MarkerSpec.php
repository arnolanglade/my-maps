<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker;
use PhpSpec\ObjectBehavior;

class MarkerSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(Marker::class);
    }
}
