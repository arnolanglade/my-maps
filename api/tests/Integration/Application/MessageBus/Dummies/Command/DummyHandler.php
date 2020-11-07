<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\MessageBus\Dummies\Command;

use MyMaps\Libraries\MessageBus\MessageBus;
use MyMaps\Tests\Integration\Application\MessageBus\Dummies\Event\DummyEvent;
use Symfony\Component\Messenger\Handler\MessageHandlerInterface;

final class DummyHandler implements MessageHandlerInterface
{
    private MessageBus $eventBus;

    public function __construct(MessageBus $eventBus)
    {
        $this->eventBus = $eventBus;
    }

    public function __invoke(DummyCommand $command): void
    {
        $this->eventBus->handle(new DummyEvent());
    }
}
