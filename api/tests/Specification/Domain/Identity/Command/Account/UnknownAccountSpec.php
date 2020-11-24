<?php

namespace Specification\MyMaps\Domain\Identity\Command\Account;

use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\UnknownAccount;
use MyMaps\Domain\Identity\Command\Account\Username;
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

    function it builds itself from a username()
    {
        $this::withUsername(new Username('username'))
            ->getMessage()
            ->shouldReturn("There is no account with the username 'username'");
    }

    function it builds itself from an email()
    {
        $this::withEmail(new Email('al@gmail.com'))
            ->getMessage()
            ->shouldReturn("There is no account with the email 'al@gmail.com'");
    }
}
