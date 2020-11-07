<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\MessageBus\Dummies\Event;

use Symfony\Component\Messenger\Handler\MessageHandlerInterface;

final class DummySubscriber implements MessageHandlerInterface
{
    private bool $eventHasBeenSuccessfullyDispatched = false;

    public function __invoke(DummyEvent $command): void
    {
        $this->eventHasBeenSuccessfullyDispatched = true;
    }

    public function eventHasBeenSuccessfullyDispatch(): bool
    {
        return $this->eventHasBeenSuccessfullyDispatched;
    }
}
