<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerName;
use PhpSpec\ObjectBehavior;

class MarkerNameSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('marker name');
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerName::class);
    }

    function it turns marker name into a string()
    {
        $this->__toString()->shouldReturn('marker name');
    }
}
