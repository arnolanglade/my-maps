<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\DeleteMarker\DeleteMarkerFromMap as Command;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class DeleteMarkerFromMap implements Controller
{
    private CommandBus $commandBus;
    private TokenStorageInterface $tokenStorage;

    public function __construct(
        CommandBus $commandBus,
        TokenStorageInterface $tokenStorage
    ) {
        $this->commandBus = $commandBus;
        $this->tokenStorage = $tokenStorage;
    }

    public function __invoke(string $mapId, string $markerId): Response
    {
        $cartographer = '';
        if (null !== $this->tokenStorage->getToken()) {
            $cartographer = $this->tokenStorage->getToken()->getUsername();
        }

        $this->commandBus->handle(new Command($mapId, $markerId, $cartographer));

        return new JsonResponse(null, Response::HTTP_CREATED);
    }
}
