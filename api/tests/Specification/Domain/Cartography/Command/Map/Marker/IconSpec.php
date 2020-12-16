<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Marker\Icon;
use PhpSpec\ObjectBehavior;

class IconSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('marker');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Icon::class);
    }

    function it builds an icon from its name or categories()
    {
        $this::fromNameOrCategories('aerialway')->shouldBeLike(new Icon('aerialway'));
        $this::fromNameOrCategories('marker', 'cat', 'aerialway')->shouldBeLike(new Icon('aerialway'));
        $this::fromNameOrCategories('', 'cat', 'aerialway')->shouldBeLike(new Icon('aerialway'));
    }

    function it turns icon into string()
    {
        $this->__toString()->shouldReturn('marker');
    }
}
