<?php

namespace Specification\MyMaps\Domain\Identity\Write\Account;

use MyMaps\Domain\Identity\Write\Account\UnknownAccount;
use MyMaps\Domain\Identity\Write\Account\Username;
use PhpSpec\ObjectBehavior;

class UnknownAccountSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(UnknownAccount::class);
    }

    function it is an exception()
    {
        $this->shouldHaveType(\Exception::class);
    }

    function it build the exception from a username()
    {
        $this::withId(new Username('username'))
            ->getMessage()
            ->shouldReturn("There is no account with the username 'username'");
    }
}
