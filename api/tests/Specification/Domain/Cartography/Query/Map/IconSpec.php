<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Domain\Cartography\Query\Map\Icon;
use PhpSpec\ObjectBehavior;

class IconSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(\MyMaps\Domain\Cartography\Query\Map\Icon::class);
    }

    function it builds the icon that match the first category codes()
    {
        $this::fromCategoryCodes(['cat', 'airport', 'cross'])->shouldBeLike(
            new \MyMaps\Domain\Cartography\Query\Map\Icon('airport', '#bd3c4e')
        );
    }

    function it builds default icon if the category codes do not match an existing category()
    {
        $this::fromCategoryCodes(['cat', 'cat1', 'cat2'])->shouldBeLike(
            new \MyMaps\Domain\Cartography\Query\Map\Icon()
        );
    }

    function it turns an icon into an array()
    {
        $this->toArray()->shouldReturn([
            'icon' => 'marker',
            'color' => '#2196f3',
        ]);
    }
}
