<?php

namespace Specification\MyMaps\Domain\Identity\Write\Notification;

use MyMaps\Domain\Identity\Write\Notification\AccountCreatedNotification;
use PhpSpec\ObjectBehavior;

class AccountCreatedNotificationSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(AccountCreatedNotification::class);
    }
}
