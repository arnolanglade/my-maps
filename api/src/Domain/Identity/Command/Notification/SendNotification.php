<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Notification;

interface SendNotification
{
    /**
     * @throws \RuntimeException
     */
    public function send(Notification $notification): void;
}
