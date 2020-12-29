<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\Name;
use PhpSpec\ObjectBehavior;

class NameSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('marker name');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Name::class);
    }

    function it turns marker name into a string()
    {
        $this->__toString()->shouldReturn('marker name');
    }
}
