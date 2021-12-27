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

    function it raises en error if the role does not exist()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('__construct', ['WRONG_ROLE']);
    }

    function it build an user role()
    {
        $this::user()->shouldBeLike(new Role('ROLE_USER'));
    }

    function it build an admin role()
    {
        $this::admin()->shouldBeLike(new Role('ROLE_ADMIN'));
    }

    function it retuns true if the account has an admin role()
    {
        $this::admin()->isAdmin()->shouldReturn(true);
    }

    function it retuns false if the account does not have an admin role()
    {
        $this::user()->isAdmin()->shouldReturn(false);
    }

    function it turns a user role into an array of symfony role()
    {
        $this->toSymfonyRole()->shouldReturn(['ROLE_USER']);
    }

    function it turns a role into a string()
    {
        $this->__toString()->shouldReturn('ROLE_USER');
    }
}
