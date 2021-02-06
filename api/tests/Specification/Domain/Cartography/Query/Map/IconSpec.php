<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Domain\Cartography\Query\Map\Icon;
use PhpSpec\ObjectBehavior;

class IconSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(Icon::class);
    }


    function it builds the icon from a icon code()
    {
        $this::fromCode('airport')->shouldBeLike(
            new Icon('airport', '#bd3c4e')
        );
    }

    function it builds default icon if the icon code do not match an existing icon()
    {
        $this::fromCode('cat')->shouldBeLike(
            new Icon()
        );
    }

    function it turns an icon into an array()
    {
        $this->toArray()->shouldReturn([
            'icon' => 'marker',
            'color' => '#2196f3',
        ]);
    }

    function it turns an icon into a string()
    {
        $this->__toString()->shouldReturn('marker');
    }
}
