<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\Creation;

use MyMaps\Domain\Identity\Write\Account\AccountCreated;
use MyMaps\Domain\Identity\Write\Notification\AccountCreatedNotification;
use MyMaps\Domain\Identity\Write\Notification\SendNotification;

class SendNotificationAfterCreatingAccount
{
    private SendNotification $sendNotification;

    public function __construct(SendNotification $sendNotification)
    {
        $this->sendNotification = $sendNotification;
    }

    public function __invoke(AccountCreated $event): void
    {
        $this->sendNotification->send(new AccountCreatedNotification($event->email(), $event->username()));
    }
}
