<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Domain\Cartography\Command\MarkerCategory\Icon;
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
