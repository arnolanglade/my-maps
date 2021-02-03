<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\Role;
use PhpSpec\ObjectBehavior;

class RoleSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(false);
    }

    function it is initializable()
    {
        $this->shouldHaveType(Role::class);
    }

    function it build an administrator role()
    {
        $this::administrator()->shouldBeLike(new Role(true));
    }

    function it build an cartographer role()
    {
        $this::cartographer()->shouldBeLike(new Role(false));
    }

    function it turns a role into a string()
    {
        $this->__toString()->shouldReturn('0');
    }
}
