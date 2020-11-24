<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword;

use MyMaps\Domain\Identity\Command\Account\RenewalPasswordTokenGenerated;
use MyMaps\Domain\Identity\Command\Notification\AskForNewPasswordNotification;
use MyMaps\Domain\Identity\Command\Notification\SendNotification;

class SendNotificationAfterAskingForNewPassword
{
    private SendNotification $sendNotification;

    public function __construct(SendNotification $sendNotification)
    {
        $this->sendNotification = $sendNotification;
    }

    public function __invoke(RenewalPasswordTokenGenerated $event): void
    {
        $this->sendNotification->send(new AskForNewPasswordNotification($event->email(), $event->username(), $event->renewalPasswordToken()));
    }
}
