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

final class WebGetCartographerMaps implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage
    ) {
    }

    public function __invoke(Request $request): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUsername() ?? '';
        $response = $this->queryBus->handle(new GetCartographerMaps($cartographer))->normalize();

        return new JsonResponse($response);
    }
}
