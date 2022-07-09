<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\Map\UnknownMap;
use MyMaps\Domain\Cartography\Query\UseCase\Map\OpenMap;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebOpenMapAccessibleTroughLink implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage
    ) {
    }

    #[Route('/maps/{mapId}/through-link', name: 'open_map_accessible_through_link', format: 'json', methods: ['GET'])]
    public function __invoke(string $mapId): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        try {
            $response = $this->queryBus->handle(new OpenMap($mapId, $cartographer, true))->normalize();
        } catch (UnknownMap) {
            return new Response(null, Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse($response);
    }
}
