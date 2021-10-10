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
    public function __construct(private MessengerCommandBus $commandBus)
    {
    }

    public function load(): void
    {
        $nantesMapId = Uuid::uuid4()->toString();
        $this->commandBus->handle(new CreateMap(
            'Nantes',
            'Ma vie sur Nantes',
            ['laure'],
            false,
            'arn0',
            $nantesMapId,
        ));

        $this->commandBus->handle(new AddMarkerToMap(
            $nantesMapId,
            Uuid::uuid4()->toString(),
            47.206724,
            -1.554783,
            'Bubar',
            'Bubar, Nantes, Loire-Atlantique 44200, France',
            'description',
            'link',
            ['bar', 'pub', 'alcohol', 'liquor', 'beer'],
            'poi.841813657917',
            'arn0',
            false,
        ));

        $this->commandBus->handle(new AddMarkerToMap(
            $nantesMapId,
            Uuid::uuid4()->toString(),
            47.212177,
            -1.561763,
            'Le Cambronne',
            'Le Cambronne, 6 Rue L\'Heronniere, Nantes, Loire-Atlantique 44000, France',
            'description',
            'link',
            ['french restaurant', 'french food', 'restaurant'],
            'poi.1125281439415',
            'arn0',
            false,
        ));

        $bordeauxMapId = Uuid::uuid4()->toString();
        $this->commandBus->handle(new CreateMap(
            'Bordeaux',
            'Ma vie sur Bordeaux',
            ['billy'],
            false,
            'arn0',
            $bordeauxMapId,
        ));

        $this->commandBus->handle(new AddMarkerToMap(
            $bordeauxMapId,
            Uuid::uuid4()->toString(),
            44.854651,
            -0.569822,
            'The Golden Apple',
            'The Golden Apple, 46 rue Borie, Bordeaux, Gironde 33300, France',
            'description',
            'link',
            ['bar', 'alcohol'],
            'poi.764504247319',
            'arn0',
            false,
        ));
    }
}
