<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Cartographer\UseCase;

use MyMaps\Domain\Identity\Write\Account\AccountCreated;
use MyMaps\Libraries\MessageBus\MessageBus;

class RegisterCartographerAfterAccountCreation
{
    private MessageBus $commandBus;

    public function __construct(MessageBus $commandBus)
    {
        $this->commandBus = $commandBus;
    }

    public function __invoke(AccountCreated $event): void
    {
        $this->commandBus->handle(new RegisterCartographer(
            (string) $event->username(),
            (string) $event->email()
        ));
    }
}
