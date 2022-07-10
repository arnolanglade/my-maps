<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\AccessibleThroughLink;
use PhpSpec\ObjectBehavior;

class AccessibleThroughLinkSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(true);
    }

    function it is initializable()
    {
        $this->shouldHaveType(AccessibleThroughLink::class);
    }

    function it does not let the map accessible through a link()
    {
        $this::no()->shouldBeLike(new AccessibleThroughLink(false));
    }

    function it lets the map accessible through a link()
    {
        $this::yes()->shouldBeLike(new AccessibleThroughLink(true));
    }

    function its state representation is a boolean()
    {
        $this->toState()->shouldReturn(true);
    }
}
