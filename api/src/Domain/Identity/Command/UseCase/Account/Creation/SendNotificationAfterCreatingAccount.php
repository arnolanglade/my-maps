<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\UseCase\Account\Creation;

use MyMaps\Domain\Identity\Command\Account\AccountCreated;
use MyMaps\Domain\Identity\Command\Notification\AccountCreatedNotification;
use MyMaps\Domain\Identity\Command\Notification\SendNotification;

class SendNotificationAfterCreatingAccount
{
    public function __construct(private SendNotification $sendNotification)
    {
    }

    public function __invoke(AccountCreated $event): void
    {
        $this->sendNotification->send(new AccountCreatedNotification($event->email(), $event->username()));
    }
}
