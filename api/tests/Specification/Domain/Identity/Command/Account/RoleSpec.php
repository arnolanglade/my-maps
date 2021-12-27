<?php

namespace Specification\MyMaps\Domain\Identity\Command\Account;

use MyMaps\Domain\Identity\Command\Account\Role;
use PhpSpec\ObjectBehavior;

class RoleSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('ROLE_USER');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Role::class);
    }

    function it build an user role()
    {
        $this::user()->shouldBeLike(new Role('ROLE_USER'));
    }

    function it build an admin role()
    {
        $this::admin()->shouldBeLike(new Role('ROLE_ADMIN'));
    }

    function it turns a user role into an array of symfony role()
    {
        $this->toSymfonyRole()->shouldReturn(['ROLE_USER']);
    }

    function it turns a admin role into an array of symfony role()
    {
        $this->toSymfonyRole()->shouldReturn(['ROLE_USER']);
    }

    function it turns a role into a string()
    {
        $this->__toString()->shouldReturn('ROLE_USER');
    }
}
