<?php

namespace Specification\MyMaps\Domain\Identity\Command\Account;

use MyMaps\Domain\Identity\Command\Account\RenewalPasswordToken;
use PhpSpec\ObjectBehavior;

class RenewalPasswordTokenSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('c3f2783b-607b-4a21-aed3-c92104ea0b83');
    }

    function it is initializable()
    {
        $this->shouldHaveType(RenewalPasswordToken::class);
    }

    function it turns itself into a string()
    {
        $this->__toString()->shouldReturn('c3f2783b-607b-4a21-aed3-c92104ea0b83');
    }
}
