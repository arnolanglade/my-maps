<?php

namespace Specification\MyMaps\Domain\Identity\Command\Account;

use MyMaps\Domain\Identity\Command\Account\Role;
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

    function it build an user role()
    {
        $this::user()->shouldBeLike(new Role(false));
    }

    function it build an admin role()
    {
        $this::admin()->shouldBeLike(new Role(true));
    }

    function it turns a user role into an array of symfony role()
    {
        $this->toSymfonyRole()->shouldReturn(['ROLE_USER']);
    }

    function it turns a admin role into an array of symfony role()
    {
        $this->beConstructedWith(true);
        $this->toSymfonyRole()->shouldReturn(['ROLE_USER', 'ROLE_ADMINISTRATOR']);
    }

    function it turns a role into a string()
    {
        $this->__toString()->shouldReturn('0');
    }
}
