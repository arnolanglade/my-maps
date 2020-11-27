<?php

namespace Specification\MyMaps\Domain\Identity\Command\Account;

use MyMaps\Domain\Identity\Command\Account\AccountId;
use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordTokenGenerated;
use MyMaps\Domain\Identity\Command\Account\Username;
use PhpSpec\ObjectBehavior;

class RenewalPasswordTokenGeneratedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new AccountId('c011063b-f183-4977-9d0f-e1bcd255d018'),
            new Username('arn0'),
            new Email('al@gmail.com'),
            new RenewalPasswordToken('6b3918ae-2f15-4310-a6cb-99a0bcc63f85')
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(RenewalPasswordTokenGenerated::class);
    }
}
