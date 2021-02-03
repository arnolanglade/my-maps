<?php

namespace Specification\MyMaps\Domain\Identity\Command\Account;

use MyMaps\Domain\Identity\Command\Account\AccountCreated;
use MyMaps\Domain\Identity\Command\Account\AccountId;
use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\Password;
use MyMaps\Domain\Identity\Command\Account\Role;
use MyMaps\Domain\Identity\Command\Account\Username;
use PhpSpec\ObjectBehavior;

class AccountCreatedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new AccountId('c011063b-f183-4977-9d0f-e1bcd255d018'),
            new Username('arn0'),
            new Email('al@gmail.com'),
            new Password('$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu'),
            Role::admin()
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(AccountCreated::class);
    }
}
