<?php

namespace Specification\MyMaps\Domain\Identity\Write\Account;

use MyMaps\Domain\Identity\Write\Account\RenewalPasswordToken;
use PhpSpec\ObjectBehavior;

class RenewalPasswordTokenSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('4b3403665fea6');
    }

    function it is initializable()
    {
        $this->shouldHaveType(RenewalPasswordToken::class);
    }

    function it initializes the token()
    {
        $this::initialize()->shouldBeLike(new RenewalPasswordToken(''));
    }

    function it generates a token()
    {
        $this->generate()->shouldReturn(null);
    }

    function it checks if the token is generated()
    {
        $this->isGenerated()->shouldReturn(true);
    }

    function it turns itself into a string()
    {
        $this->__toString()->shouldReturn('4b3403665fea6');
    }
}
