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

    function it hides a marker accesible through link()
    {
        $this::no()->shouldBeLike(new HideOnMapAccessibleThroughLink(false));
    }

    function it displayed a marker accesible through link()
    {
        $this::yes()->shouldBeLike(new HideOnMapAccessibleThroughLink(true));
    }

    function its state representation is a boolean()
    {
        $this->toState()->shouldReturn(true);
    }
}
