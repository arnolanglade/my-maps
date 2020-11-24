<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Notification;

use MyMaps\Domain\Identity\Command\Notification\Notification;
use MyMaps\Domain\Identity\Command\Notification\SendNotification;

class InMemorySendNotification implements SendNotification
{
    /** @var Notification[] */
    private array $notifications = [];

    /**
     * {@inheritdoc}
     */
    public function send(Notification $notification): void
    {
        $this->notifications[] = $notification;
    }

    /**
     * @internal
     */
    public function isSentTo(string $notificationClassname, string $recipient): bool
    {
        $foundNotification = \current(
            \array_filter(
                $this->notifications,
                fn (Notification $notification) => $notification instanceof $notificationClassname && $notification->isSentTo($recipient)
            )
        );

        return false !== $foundNotification;
    }
}
