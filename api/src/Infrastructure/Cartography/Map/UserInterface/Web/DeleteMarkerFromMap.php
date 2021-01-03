<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\DeleteMarker\DeleteMarkerFromMap as Command;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\HttpKernelInterface;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class DeleteMarkerFromMap implements Controller
{
    private CommandBus $commandBus;
    private TokenStorageInterface $tokenStorage;
    private HttpKernelInterface $kernel;
    private RequestStack $requestStack;

    public function __construct(
        CommandBus $commandBus,
        TokenStorageInterface $tokenStorage,
        HttpKernelInterface $kernel,
        RequestStack $requestStack
    ) {
        $this->commandBus = $commandBus;
        $this->tokenStorage = $tokenStorage;
        $this->kernel = $kernel;
        $this->requestStack = $requestStack;
    }

    public function __invoke(string $mapId, string $markerId): Response
    {
        $cartographer = '';
        if (null !== $this->tokenStorage->getToken()) {
            $cartographer = $this->tokenStorage->getToken()->getUsername();
        }

        $this->commandBus->handle(new Command($mapId, $markerId, $cartographer));

        if (null === $request = $this->requestStack->getCurrentRequest()) {
            throw new \RuntimeException('The request must not be empty');
        }

        $attributes['_controller'] = OpenMap::class;
        $attributes['mapId'] = $mapId;
        $subRequest = $request->duplicate([], null, $attributes);

        return $this->kernel->handle($subRequest, HttpKernelInterface::SUB_REQUEST);
    }
}
