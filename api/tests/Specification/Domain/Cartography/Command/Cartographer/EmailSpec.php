<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\Email;
use PhpSpec\ObjectBehavior;

class EmailSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('al@gmail.com');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Email::class);
    }

    function it should be build with a valid email()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('__construct', ['arnaudgmail.com']);
    }

    function it turns itself into a string()
    {
        $this->__toString()->shouldReturn('al@gmail.com');
    }

    function it checks if an email equals another one()
    {
        $this->equals(new Email('al@gmail.com'))->shouldReturn(true);
        $this->equals(new Email('other-al@gmail.com'))->shouldReturn(false);
    }
}
