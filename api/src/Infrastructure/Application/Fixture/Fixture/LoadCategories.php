<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Fixture\Fixture;

use MyMaps\Infrastructure\Application\Fixture\Fixture;
use MyMaps\Libraries\MessageBus\Command\MessengerCommandBus;

final class LoadCategories implements Fixture
{
    private MessengerCommandBus $commandBus;

    public function __construct(MessengerCommandBus $commandBus)
    {
        $this->commandBus = $commandBus;
    }

    public function load(): void
    {

    }
}
