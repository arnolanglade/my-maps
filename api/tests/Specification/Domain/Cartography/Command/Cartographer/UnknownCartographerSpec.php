<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\UnknownCartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use PhpSpec\ObjectBehavior;

class UnknownCartographerSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(UnknownCartographer::class);
    }

    function it is an exception()
    {
        $this->shouldHaveType(\Exception::class);
    }

    function it builds itself from a username()
    {
        $this::withUsername(new Username('username'))
            ->getMessage()
            ->shouldReturn("There is no cartographer with the username 'username'");
    }
}
