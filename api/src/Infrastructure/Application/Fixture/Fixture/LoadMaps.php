<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Fixture\Fixture;

use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\AddMarkerToMap;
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
        $nantesMapId = Uuid::uuid4()->toString();
        $this->commandBus->handle(new CreateMap(
            'Nantes',
            'arn0',
            $nantesMapId,
        ));

        $this->commandBus->handle(new AddMarkerToMap(
            $nantesMapId,
            'poi.841813657917',
            'bar',
            47.206724,
            -1.554783,
            'Bubar',
            'Bubar, Nantes, Loire-Atlantique 44200, France',
            ['bar', 'pub', 'alcohol', 'liquor', 'beer'],
            'arn0'
        ));

        $this->commandBus->handle(new AddMarkerToMap(
            $nantesMapId,
            'poi.1125281439415',
            'restaurant',
            47.212177,
            -1.561763,
            'Le Cambronne',
            'Le Cambronne, 6 Rue L\'Heronniere, Nantes, Loire-Atlantique 44000, France',
            ['french restaurant', 'french food', 'restaurant'],
            'arn0'
        ));

        $bordeauxMapId = Uuid::uuid4()->toString();
        $this->commandBus->handle(new CreateMap(
            'Bordeaux',
            'arn0',
            $bordeauxMapId,
        ));

        $this->commandBus->handle(new AddMarkerToMap(
            $bordeauxMapId,
            'poi.764504247319',
            'bar',
            44.854651,
            -0.569822,
            'The Golden Apple',
            'The Golden Apple, 46 rue Borie, Bordeaux, Gironde 33300, France',
            ['bar', 'alcohol'],
            'arn0'
        ));
    }
}
