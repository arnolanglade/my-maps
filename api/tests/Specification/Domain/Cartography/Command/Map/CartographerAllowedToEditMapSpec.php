<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\CartographerAllowedToEditMap;
use PhpSpec\ObjectBehavior;

class CartographerAllowedToEditMapSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(['Pepito', 'arn0']);
    }

    function it is initializable()
    {
        $this->shouldHaveType(CartographerAllowedToEditMap::class);
    }

    function it turns cartographer into a string()
    {
        $this->__toString()->shouldReturn('{Pepito,arn0}');
    }
}
