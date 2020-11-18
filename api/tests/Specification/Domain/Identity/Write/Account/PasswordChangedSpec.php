<?php

namespace Specification\MyMaps\Domain\Identity\Write\Account;

use MyMaps\Domain\Identity\Write\Account\PasswordChanged;
use PhpSpec\ObjectBehavior;

class PasswordChangedSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(PasswordChanged::class);
    }
}
