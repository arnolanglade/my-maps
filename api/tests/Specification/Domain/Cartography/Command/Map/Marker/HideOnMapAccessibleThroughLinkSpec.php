<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\HideOnMapAccessibleThroughLink;
use PhpSpec\ObjectBehavior;

class HideOnMapAccessibleThroughLinkSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(true);
    }

    function it is initializable()
    {
        $this->shouldHaveType(HideOnMapAccessibleThroughLink::class);
    }

    function its state representation is a boolean()
    {
        $this->toState()->shouldReturn(true);
    }
}
