<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\IsAdmin;
use PhpSpec\ObjectBehavior;

class IsAdminSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(false);
    }

    function it is initializable()
    {
        $this->shouldHaveType(IsAdmin::class);
    }

    function it build an administrator role()
    {
        $this::yes()->shouldBeLike(new IsAdmin(true));
    }

    function it build an cartographer role()
    {
        $this::no()->shouldBeLike(new IsAdmin(false));
    }

    function it turns a role into a string()
    {
        $this->toState()->shouldReturn(false);
    }
}
