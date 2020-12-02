<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Fixture\Fixture;

use MyMaps\Domain\Cartography\Command\Map\UseCase\Creation\CreateMap;
use MyMaps\Infrastructure\Application\Fixture\Fixture;
use MyMaps\Libraries\MessageBus\Command\MessengerCommandBus;
use Ramsey\Uuid\Uuid;

final class LoadMaps implements Fixture
{
    private MessengerCommandBus $commandBus;

    public function __construct(MessengerCommandBus $commandBus)
    {
        $this->commandBus = $commandBus;
    }

    public function load(): void
    {
        $this->commandBus->handle(new CreateMap(
            'Bons plans Nantes',
            'arn0',
            Uuid::uuid4()->toString(),
        ));

        $this->commandBus->handle(new CreateMap(
            'Bons plans Bordeaux',
            'arn0',
            Uuid::uuid4()->toString(),
        ));
    }
}
