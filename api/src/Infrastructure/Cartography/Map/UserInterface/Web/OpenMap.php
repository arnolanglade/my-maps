<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\Map\UseCase\OpenMap as Query;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class OpenMap implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage
    ) {
    }

    public function __invoke(string $mapId): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUsername() ?? '';
        $response = $this->queryBus->handle(new Query($mapId, $cartographer))->normalize();

        return new JsonResponse($response);
    }
}
