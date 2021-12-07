<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MarkerCategory;

use MyMaps\Domain\Cartography\Query\MarkerCategory\Icon;
use PhpSpec\ObjectBehavior;

class IconSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('water');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Icon::class);
    }

    function it returns the icon color()
    {
        $this->color()->shouldReturn('#79504f');
    }

    function it returns the default icon color if icon does exist()
    {
        $this->beConstructedWith('unknown');
        $this->color()->shouldReturn('');
    }
}
