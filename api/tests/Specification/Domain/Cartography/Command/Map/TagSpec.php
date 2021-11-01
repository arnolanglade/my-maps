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

    function it raises an error if the given does not exist()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('__construct', ['wrong-tag']);
    }

    function it builds a city()
    {
        $this::city()->shouldBeLike(new Tag('city'));
    }

    function it builds a travel()
    {
        $this::travel()->shouldBeLike(new Tag('travel'));
    }

    function it builds an empty tag()
    {
        $this::none()->shouldBeLike(new Tag('none'));
    }

    function its state representation is a string()
    {
        $this->toState()->shouldReturn('city');
    }
}
