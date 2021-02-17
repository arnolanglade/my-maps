<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\CartographerAllowedToEdit;
use PhpSpec\ObjectBehavior;

class CartographerAllowedToEditSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(['Pepito', 'arn0']);
    }

    function it is initializable()
    {
        $this->shouldHaveType(CartographerAllowedToEdit::class);
    }

    function it turns cartographer into a string()
    {
        $this->__toString()->shouldReturn('{Pepito,arn0}');
    }
}
