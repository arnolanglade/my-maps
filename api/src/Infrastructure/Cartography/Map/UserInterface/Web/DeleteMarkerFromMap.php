<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\DeleteMarker\DeleteMarkerFromMap as Command;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

final class DeleteMarkerFromMap
{
    private CommandBus $commandBus;

    public function __construct(CommandBus $commandBus)
    {
        $this->commandBus = $commandBus;
    }

    public function __invoke(string $mapId, string $markerId): Response
    {
        $this->commandBus->handle(new Command($mapId, $markerId));

        return new JsonResponse(null, Response::HTTP_CREATED);
    }
}
