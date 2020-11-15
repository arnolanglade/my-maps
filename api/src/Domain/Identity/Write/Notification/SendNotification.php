<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Notification;

interface SendNotification
{
    /**
     * @throws \RuntimeException
     */
    public function send(Notification $notification): void;
}
