<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\Creation;

use MyMaps\Domain\Identity\Command\Account\AccountCreated;
use MyMaps\Domain\Identity\Command\Notification\AccountCreatedNotification;
use MyMaps\Domain\Identity\Command\Notification\SendNotification;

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
