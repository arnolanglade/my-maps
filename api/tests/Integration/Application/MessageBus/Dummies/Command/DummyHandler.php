<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\MessageBus\Dummies\Command;

use MyMaps\Libraries\MessageBus\Command\EventBus;
use MyMaps\Tests\Integration\Application\MessageBus\Dummies\Event\DummyEvent;
use Symfony\Component\Messenger\Handler\MessageHandlerInterface;

final class DummyHandler implements MessageHandlerInterface
{
    private EventBus $eventBus;

    public function __construct(EventBus $eventBus)
    {
        $this->eventBus = $eventBus;
    }

    public function __invoke(DummyCommand $command): void
    {
        $this->eventBus->handle(new DummyEvent());
    }
}
