<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Fixture\Fixture;

use MyMaps\Domain\Identity\Command\Account\UseCase\Creation\CreateAnAccount;
use MyMaps\Infrastructure\Application\Fixture\Fixture;
use MyMaps\Libraries\MessageBus\Command\MessengerCommandBus;

final class LoadAccounts implements Fixture
{
    private MessengerCommandBus $commandBus;

    public function __construct(MessengerCommandBus $commandBus)
    {
        $this->commandBus = $commandBus;
    }

    public function load(): void
    {
        $this->commandBus->handle(new CreateAnAccount(
            'baee36e9-e06e-4eb2-80a4-67b6db80d36d',
            'arn0',
            'arnaud.langlade@gmail.com',
            'Password1',
            'Password1',
            true
        ));

        $this->commandBus->handle(new CreateAnAccount(
            'c427a3fa-10c7-4d10-8f08-5c0a1b00a65f',
            'laure',
            'arnaud.langlade@gmail.com',
            'Password1',
            'Password1',
            false
        ));

        $this->commandBus->handle(new CreateAnAccount(
            'a8f2664a-4f87-4494-a032-72553d3737b1',
            'billy',
            'billy@gmail.com',
            'Password1',
            'Password1',
            false
        ));
    }
}
