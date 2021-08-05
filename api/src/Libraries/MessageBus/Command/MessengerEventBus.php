<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Command;

use Symfony\Component\Messenger\MessageBusInterface;

final class MessengerEventBus implements EventBus
{
    public function __construct(private MessageBusInterface $eventBus)
    {
    }

    /**
     * {@inheritdoc}
     */
    public function handle(Event $event): void
    {
        $this->eventBus->dispatch($event);
    }
}
