<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus;

use MyMaps\Infrastructure\Application\Exception\InvalidFormException;
use Symfony\Component\Messenger\Exception\ValidationFailedException;
use Symfony\Component\Messenger\HandleTrait;
use Symfony\Component\Messenger\MessageBusInterface;

final class CommandBus implements MessageBus
{
    use HandleTrait { handle as private handleMessage; }

    public function __construct(MessageBusInterface $commandBus)
    {
        $this->messageBus = $commandBus;
    }

    /**
     * {@inheritdoc}
     */
    public function handle($command): void
    {
        try {
            $this->handleMessage($command);
        } catch (ValidationFailedException $exception) {
            throw new InvalidFormException($exception);
        }
    }
}
