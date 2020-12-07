<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\Map\UseCase\GetCartographerMaps;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class MapList implements Controller
{
    private QueryBus $queryBus;
    private TokenStorageInterface $tokenStorage;

    public function __construct(
        QueryBus $queryBus,
        TokenStorageInterface $tokenStorage
    ) {
        $this->queryBus = $queryBus;
        $this->tokenStorage = $tokenStorage;
    }

    public function __invoke(Request $request): Response
    {
        $response = new \stdClass();
        if (null !== $this->tokenStorage->getToken()) {
            $cartographer = $this->tokenStorage->getToken()->getUsername();
            $response = $this->queryBus->handle(new GetCartographerMaps($cartographer))->normalize();
        }

        return new JsonResponse($response);
    }
}
