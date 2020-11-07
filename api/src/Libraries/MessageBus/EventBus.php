<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus;

use Symfony\Component\Messenger\MessageBusInterface;

final class EventBus implements MessageBus
{
    private MessageBusInterface $eventBus;

    public function __construct(MessageBusInterface $eventBus)
    {
        $this->eventBus = $eventBus;
    }

    /**
     * {@inheritdoc}
     */
    public function handle($event): void
    {
        $this->eventBus->dispatch($event);
    }
}
