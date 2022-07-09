<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\UseCase\Account\ResetPassword;

use MyMaps\Domain\Identity\Command\Account\RenewalPasswordTokenGenerated;
use MyMaps\Domain\Identity\Command\Notification\AskForNewPasswordNotification;
use MyMaps\Domain\Identity\Command\Notification\SendNotification;

class SendNotificationAfterAskingForNewPassword
{
    public function __construct(private SendNotification $sendNotification)
    {
    }

    public function __invoke(RenewalPasswordTokenGenerated $event): void
    {
        $this->sendNotification->send(new AskForNewPasswordNotification($event->email(), $event->username(), $event->renewalPasswordToken()));
    }
}
