<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Command;

use Symfony\Component\Messenger\MessageBusInterface;

final class MessengerEventBus implements EventBus
{
    private MessageBusInterface $eventBus;

    public function __construct(MessageBusInterface $eventBus)
    {
        $this->eventBus = $eventBus;
    }

    /**
     * {@inheritdoc}
     */
    public function handle(Event $event): void
    {
        $this->eventBus->dispatch($event);
    }
}
