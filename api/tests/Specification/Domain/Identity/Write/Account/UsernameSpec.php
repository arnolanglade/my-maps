<?php

namespace Specification\MyMaps\Domain\Identity\Write\Account;

use MyMaps\Domain\Identity\Write\Account\Username;
use PhpSpec\ObjectBehavior;

class UsernameSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('arn0');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Username::class);
    }

    function it turns the username into a string()
    {
        $this->__toString()->shouldReturn('arn0');
    }

    function it should constain at least 3 characters()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('__construct', ['di']);
    }
}
