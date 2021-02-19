<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\CartographersAllowedToEditMap;
use PhpSpec\ObjectBehavior;

class CartographersAllowedToEditMapSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(['Pepito', 'arn0']);
    }

    function it is initializable()
    {
        $this->shouldHaveType(CartographersAllowedToEditMap::class);
    }

    function it turns cartographer into a string()
    {
        $this->__toString()->shouldReturn('{Pepito,arn0}');
    }
}
