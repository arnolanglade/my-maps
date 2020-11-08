<?php

namespace Specification\MyMaps\Domain\Identity\Write\Account;

use MyMaps\Domain\Identity\Write\Account\AccountCreated;
use MyMaps\Domain\Identity\Write\Account\AccountId;
use MyMaps\Domain\Identity\Write\Account\Email;
use MyMaps\Domain\Identity\Write\Account\Password;
use MyMaps\Domain\Identity\Write\Account\Username;
use PhpSpec\ObjectBehavior;

class AccountCreatedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new AccountId('c011063b-f183-4977-9d0f-e1bcd255d018'),
            new Username('arn0'),
            new Email('al@gmail.com'),
            new Password('$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu')
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(AccountCreated::class);
    }
}
