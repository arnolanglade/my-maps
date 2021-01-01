<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Fixture\Fixture;

use MyMaps\Domain\Cartography\Command\Category\UseCase\Creation\CreateCategories;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\AddMarkerToMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\Creation\CreateMap;
use MyMaps\Infrastructure\Application\Fixture\Fixture;
use MyMaps\Libraries\MessageBus\Command\MessengerCommandBus;
use Ramsey\Uuid\Uuid;

final class LoadCategories implements Fixture
{
    private MessengerCommandBus $commandBus;

    public function __construct(MessengerCommandBus $commandBus)
    {
        $this->commandBus = $commandBus;
    }

    public function load(): void
    {
        $this->commandBus->handle(new CreateCategories([
            'bar', 'pub', 'alcohol', 'liquor', 'beer'
        ]));
    }
}
