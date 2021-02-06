<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Domain\Cartography\Command\Category\Icon;
use PhpSpec\ObjectBehavior;

class IconSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('bar');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Icon::class);
    }

    function it builds an empty icon()
    {
        $this::none()->shouldBeLike(new Icon(''));
    }

    function it turns an icon into a string()
    {
        $this->__toString()->shouldReturn('bar');
    }
}
