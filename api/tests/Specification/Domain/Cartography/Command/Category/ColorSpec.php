<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Domain\Cartography\Command\Category\Color;
use PhpSpec\ObjectBehavior;

class ColorSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('#FF0000');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Color::class);
    }

    function it raises an error if the given code is not a valid hexa code()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('__construct', ['XSD']);
    }

    function it turns a color to a string()
    {
        $this->__toString()->shouldReturn('#FF0000');
    }
}
