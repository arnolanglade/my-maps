<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use PhpSpec\ObjectBehavior;

class AddressSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('marker address');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Address::class);
    }

    function it turns marker address into a string()
    {
        $this->__toString()->shouldReturn('marker address');
    }
}
