<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\Role;
use PhpSpec\ObjectBehavior;

class RoleSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(Role::class);
    }

    function it build an administrator role()
    {
        $this::administrator()->shouldHaveType(Role::class);
    }

    function it build an cartographer role()
    {
        $this::cartographer()->shouldHaveType(Role::class);
    }

    function it turns a role into a cartographer()
    {
        $this->__toString()->shouldReturn('');
    }
}
