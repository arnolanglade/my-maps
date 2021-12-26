<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\DeleteMarker\DeleteMarkerFromMap;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\HttpKernelInterface;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebDeleteMarkerFromMap implements Controller
{
    public function __construct(
        private CommandBus $commandBus,
        private TokenStorageInterface $tokenStorage,
        private HttpKernelInterface $kernel,
        private RequestStack $requestStack
    ) {
    }

    #[Route('/maps/{mapId}/markers/{markerId}', name: 'delete_marker_from_map', format: 'json', methods: ['DELETE'])]
    public function __invoke(string $mapId, string $markerId): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';

        $this->commandBus->handle(new DeleteMarkerFromMap($mapId, $markerId, $cartographer));

        if (null === $request = $this->requestStack->getCurrentRequest()) {
            throw new \RuntimeException('The request must not be empty');
        }

        $attributes['_controller'] = WebOpenMap::class;
        $attributes['mapId'] = $mapId;
        $subRequest = $request->duplicate([], null, $attributes);

        return $this->kernel->handle($subRequest, HttpKernelInterface::SUB_REQUEST);
    }
}
