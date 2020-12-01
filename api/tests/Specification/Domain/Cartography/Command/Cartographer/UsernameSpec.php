<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use PhpSpec\ObjectBehavior;

class UsernameSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('Pepito');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Username::class);
    }

    function it turns itself into a string()
    {
        $this->__toString()->shouldReturn('Pepito');
    }

    function it should constain at least 3 characters()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('__construct', ['di']);
    }

    function it checks if an username equals another one()
    {
        $this->equals(new Username('Pepito'))->shouldReturn(true);
        $this->equals(new Username('Pepita'))->shouldReturn(false);
    }
}
