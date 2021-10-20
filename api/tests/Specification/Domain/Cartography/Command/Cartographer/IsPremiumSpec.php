<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\IsPremium;
use PhpSpec\ObjectBehavior;

class IsPremiumSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(true);
    }

    function it is initializable()
    {
        $this->shouldHaveType(IsPremium::class);
    }

    function it is not a premium cartographer()
    {
        $this::no()->shouldBeLike(new IsPremium(false));
    }

    function it is a premium cartographer()
    {
        $this::yes()->shouldBeLike(new IsPremium(true));
    }

    function its state representation is a boolean()
    {
        $this->toState()->shouldReturn(true);
    }
}
