<?php

namespace Specification\MyMaps\Domain\Identity\Command\Account;

use MyMaps\Domain\Identity\Command\Account\Password;
use PhpSpec\ObjectBehavior;

class PasswordSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Password::class);
    }

    function it builds a password from a string()
    {
        $this::fromString('Password1')->shouldHaveType(Password::class);
    }

    function it should have at least 8 characters()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromString', ['pass']);
    }

    function it should have at least one number()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromString', ['password']);
    }

    function it should have at least one uppercase letter()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromString', ['password1']);
    }
    function it should have at least one lowercase letter()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromString', ['PASSWORD1']);
    }

    function it turns itself into a string()
    {
        $this->__toString()->shouldReturn('$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu');
    }
}
