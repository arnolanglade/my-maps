<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Tag;
use PhpSpec\ObjectBehavior;

class TagSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('city');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Tag::class);
    }

    function it builds a city()
    {
        $this::city()->shouldBeLike(new Tag('city'));
    }

    function it builds a travel()
    {
        $this::travel()->shouldBeLike(new Tag('travel'));
    }

    function its state representation is a string()
    {
        $this->toState()->shouldReturn('city');
    }
}
